import sqlite3
import os

DB_NAME = 'database.db'

def init_db():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    print(f"Connected to {DB_NAME}...")

    # 1. 市场行情数据表 (保持不变)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS market_data (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,  -- 'cold', 'hot', 'scrap'
        date TEXT NOT NULL,
        json_data TEXT NOT NULL, -- 存储完整的数据点 JSON 字符串
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 2. [新增] 通用内容表 (用于存储后台设置、新闻、产品)
    # key: 'company_info', 'news', 'products'
    # value: 对应的 JSON 字符串
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS app_content (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    conn.commit()
    print("✅ Tables initialized successfully! (market_data & app_content)")
    conn.close()

if __name__ == '__main__':
    init_db()