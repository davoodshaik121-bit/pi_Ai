"""
Automated scheduler for the AI system
"""
import schedule
import time
import threading
from datetime import datetime
from free_web_scraper import FreeWebScraper
from fine_tuning import FineTuningSystem
from logger import setup_logger
import config

logger = setup_logger(__name__)

class SystemScheduler:
    """Automated scheduler for system tasks"""
    
    def __init__(self):
        self.crawler = FreeWebScraper()
        self.fine_tuning = FineTuningSystem()
        self.running = False
        self.scheduler_thread = None
    
    def run_web_crawling(self):
        """Scheduled web crawling task"""
        try:
            logger.info("Starting scheduled web crawling")
            articles_found = self.crawler.crawl_and_store_free(config.SEARCH_KEYWORDS)
            logger.info(f"Web crawling completed. Found {articles_found} new articles")
            
            # Check if fine-tuning should be triggered
            if self.fine_tuning.should_fine_tune():
                logger.info("Fine-tuning threshold reached, scheduling fine-tuning")
                self.run_fine_tuning()
                
        except Exception as e:
            logger.error(f"Error in scheduled web crawling: {str(e)}")
    
    def run_fine_tuning(self):
        """Scheduled fine-tuning task"""
        try:
            logger.info("Starting scheduled fine-tuning")
            success = self.fine_tuning.perform_fine_tuning()
            
            if success:
                logger.info("Fine-tuning completed successfully")
            else:
                logger.error("Fine-tuning failed")
                
        except Exception as e:
            logger.error(f"Error in scheduled fine-tuning: {str(e)}")
    
    def setup_schedules(self):
        """Setup all scheduled tasks"""
        # Schedule web crawling every 6 hours
        schedule.every(config.SEARCH_INTERVAL_HOURS).hours.do(self.run_web_crawling)
        
        # Schedule fine-tuning check every week
        schedule.every(config.FINE_TUNE_SCHEDULE_HOURS).hours.do(self.run_fine_tuning)
        
        # Schedule daily maintenance tasks
        schedule.every().day.at("02:00").do(self.run_maintenance)
        
        logger.info("Scheduled tasks configured:")
        logger.info(f"- Web crawling: every {config.SEARCH_INTERVAL_HOURS} hours")
        logger.info(f"- Fine-tuning: every {config.FINE_TUNE_SCHEDULE_HOURS} hours")
        logger.info("- Maintenance: daily at 02:00")
    
    def run_maintenance(self):
        """Daily maintenance tasks"""
        try:
            logger.info("Running daily maintenance")
            
            # Clean up old logs (keep last 1000 entries)
            from database import get_db_session, SystemLog
            db = get_db_session()
            
            try:
                # Get count of logs
                log_count = db.query(SystemLog).count()
                
                if log_count > 1000:
                    # Delete oldest logs
                    oldest_logs = db.query(SystemLog).order_by(
                        SystemLog.timestamp.asc()
                    ).limit(log_count - 1000).all()
                    
                    for log in oldest_logs:
                        db.delete(log)
                    
                    db.commit()
                    logger.info(f"Cleaned up {len(oldest_logs)} old log entries")
                
            finally:
                db.close()
            
            logger.info("Daily maintenance completed")
            
        except Exception as e:
            logger.error(f"Error in maintenance: {str(e)}")
    
    def start(self):
        """Start the scheduler"""
        if self.running:
            logger.warning("Scheduler is already running")
            return
        
        self.running = True
        self.setup_schedules()
        
        # Run initial web crawling
        logger.info("Running initial web crawling")
        self.run_web_crawling()
        
        # Start scheduler thread
        self.scheduler_thread = threading.Thread(target=self._run_scheduler, daemon=True)
        self.scheduler_thread.start()
        
        logger.info("Scheduler started successfully")
    
    def stop(self):
        """Stop the scheduler"""
        self.running = False
        logger.info("Scheduler stopped")
    
    def _run_scheduler(self):
        """Internal scheduler loop"""
        while self.running:
            try:
                schedule.run_pending()
                time.sleep(60)  # Check every minute
            except Exception as e:
                logger.error(f"Error in scheduler loop: {str(e)}")
                time.sleep(60)
    
    def get_next_runs(self):
        """Get information about next scheduled runs"""
        jobs_info = []
        for job in schedule.jobs:
            jobs_info.append({
                "job": str(job.job_func),
                "next_run": job.next_run,
                "interval": job.interval
            })
        return jobs_info

# Global scheduler instance
system_scheduler = SystemScheduler()