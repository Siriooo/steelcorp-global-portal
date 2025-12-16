import sqlite3
import json
import mysql.connector
from datetime import datetime
from db_config import REMOTE_DB_CONFIG, LOCAL_DB_NAME

def get_local_db_connection():
    """连接本地 SQLite 数据库"""
    conn = sqlite3.connect(LOCAL_DB_NAME)
    return conn

def fetch_from_remote_mysql():
    """从远程 MySQL 生产库获取数据"""
    print(f"[{datetime.now()}] Connecting to Remote MySQL ({REMOTE_DB_CONFIG['host']})...")
    
    data_map = {'cold': [], 'hot': [], 'scrap': []}
    
    cnx = None
    cursor = None
    
    try:
        cnx = mysql.connector.connect(**REMOTE_DB_CONFIG)
        cursor = cnx.cursor(dictionary=True)

        today_str = datetime.now().strftime('%Y-%m-%d')
        
        print(f"Querying data for date: {today_str}...")

        # -------------------------------------------------------
        # ⚠️ 修复点：将 record_data 改为 record_date
        # -------------------------------------------------------
        query = """
            SELECT category, item_name, price 
            FROM daily_prices 
            WHERE record_date = %s
        """
        
        try:
            cursor.execute(query, (today_str,))
            rows = cursor.fetchall()
        except mysql.connector.Error as e:
            # 如果这里报错，说明列名可能既不是 record_data 也不是 record_date
            print(f"\n[SQL Error] 查询失败: {e}")
            print("请运行 python check_schema.py 查看正确的列名！\n")
            return None
        
        # 降级策略：如果没有今天的数据，取最新的一天
        if not rows:
            print(f"Warning: No data found for {today_str}. Trying to fetch the latest available date...")
            fallback_query = """
                SELECT category, item_name, price 
                FROM daily_prices 
                WHERE record_date = (SELECT MAX(record_date) FROM daily_prices)
            """
            cursor.execute(fallback_query)
            rows = cursor.fetchall()

        print(f"Fetched {len(rows)} rows from MySQL.")

        # 处理数据
        for row in rows:
            cat_raw = str(row['category'])
            name = row['item_name']
            
            try:
                price = float(row['price'])
            except (TypeError, ValueError):
                continue 

            item = {"name": name, "value": price}

            # 中文分类匹配
            if "冷" in cat_raw:
                data_map['cold'].append(item)
            elif "热" in cat_raw:
                data_map['hot'].append(item)
            elif "废" in cat_raw:
                data_map['scrap'].append(item)
            else:
                pass

        return data_map

    except mysql.connector.Error as err:
        print(f"Error connecting to MySQL: {err}")
        return None
    finally:
        if cursor: cursor.close()
        if cnx: cnx.close()

def update_local_database(fetched_data):
    """更新本地 SQLite"""
    if not fetched_data:
        return

    conn = get_local_db_connection()
    cursor = conn.cursor()
    today = datetime.now().strftime('%Y-%m-%d')

    try:
        count = 0
        for category, items in fetched_data.items():
            if items:
                cursor.execute(
                    'INSERT INTO market_data (category, date, json_data) VALUES (?, ?, ?)',
                    (category, today, json.dumps(items))
                )
                count += 1
                print(f"  -> Saved {category}: {len(items)} items")
                
        if count > 0:
            conn.commit()
            print("Local database update complete.")
        else:
            print("Fetched data but all categories empty. Check keyword matching (冷/热/废).")
            
    except Exception as e:
        print(f"Error updating local SQLite: {e}")
    finally:
        conn.close()

def job():
    print(f"\n--- Job Started at {datetime.now()} ---")
    data = fetch_from_remote_mysql()
    if data:
        has_data = any(len(items) > 0 for items in data.values())
        if has_data:
            update_local_database(data)
    else:
        print("Failed to fetch data.")
    print("--- Job Finished ---\n")

if __name__ == '__main__':
    job()