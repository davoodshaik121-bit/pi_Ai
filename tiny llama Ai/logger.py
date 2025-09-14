"""
Logging system for the AI application
"""
import logging
import sys
from datetime import datetime
from database import get_db_session, SystemLog
import config

class DatabaseHandler(logging.Handler):
    """Custom logging handler to store logs in database"""
    
    def emit(self, record):
        try:
            db = get_db_session()
            log_entry = SystemLog(
                level=record.levelname,
                message=self.format(record),
                module=record.module if hasattr(record, 'module') else record.name
            )
            db.add(log_entry)
            db.commit()
            db.close()
        except Exception:
            pass  # Avoid infinite recursion if database logging fails

def setup_logger(name: str) -> logging.Logger:
    """Setup logger with file and database handlers"""
    logger = logging.getLogger(name)
    logger.setLevel(getattr(logging, config.LOG_LEVEL))
    
    # Clear existing handlers
    logger.handlers.clear()
    
    # Console handler
    console_handler = logging.StreamHandler(sys.stdout)
    console_formatter = logging.Formatter(
        '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    )
    console_handler.setFormatter(console_formatter)
    logger.addHandler(console_handler)
    
    # File handler
    file_handler = logging.FileHandler(config.LOG_FILE)
    file_formatter = logging.Formatter(
        '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    )
    file_handler.setFormatter(file_formatter)
    logger.addHandler(file_handler)
    
    # Database handler
    db_handler = DatabaseHandler()
    db_handler.setFormatter(file_formatter)
    logger.addHandler(db_handler)
    
    return logger