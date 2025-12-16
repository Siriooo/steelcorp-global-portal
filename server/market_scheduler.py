import schedule
import time
from datetime import datetime
from data_collector import job

def run_scheduler():
    print(f"Scheduler started at {datetime.now()}. Waiting for next job...")
    
    # 设置每天早上 09:00 运行
    schedule.every().day.at("09:00").do(job)

    # 调试建议：如果想快速测试，可以取消下面这行的注释（每10秒运行一次）
    # schedule.every(10).seconds.do(job)

    while True:
        schedule.run_pending()
        time.sleep(1)

if __name__ == '__main__':
    # 启动时立即尝试运行一次，确保服务重启后不用等到第二天早上才有数据
    # 如果不想启动即运行，请注释掉下面这行
    print("Running initial check on startup...")
    try:
        job()
    except Exception as e:
        print(f"Initial job failed (check DB connection): {e}")

    # 进入循环调度模式
    run_scheduler()