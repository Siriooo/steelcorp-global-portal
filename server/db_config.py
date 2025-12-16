# server/db_config.py

# 远程生产数据库配置 (数据源)
REMOTE_DB_CONFIG = {
    'host': '192.168.10.46',
    'port': 3306,
    'user': 'crawler_user',
    'password': 'AStrongPassword123',
    'database': 'steel_data_prod',
    'connect_timeout': 10
}

# 本地 Web 服务数据库配置 (缓存/展示用)
LOCAL_DB_NAME = 'database.db'