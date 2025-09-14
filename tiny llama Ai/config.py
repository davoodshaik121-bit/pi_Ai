"""
Configuration settings for the AI system
"""
import os
from dotenv import load_dotenv

load_dotenv()

# Database Configuration (Free SQLite)
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///ai_system.db")

# Ollama Configuration
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
MODEL_NAME = os.getenv("MODEL_NAME", "tinyllama:latest")

# Search Configuration (Free - no API keys needed)
USE_FREE_SEARCH = True  # Use free web scraping instead of Google API
SEARCH_KEYWORDS = [
    "artificial intelligence news",
    "machine learning breakthrough",
    "AI technology updates",
    "deep learning research"
]

# Fine-tuning Configuration
FINE_TUNE_THRESHOLD = int(os.getenv("FINE_TUNE_THRESHOLD", "100"))  # Number of new articles
FINE_TUNE_SCHEDULE_HOURS = int(os.getenv("FINE_TUNE_SCHEDULE_HOURS", "168"))  # Weekly

# Search Schedule
SEARCH_INTERVAL_HOURS = int(os.getenv("SEARCH_INTERVAL_HOURS", "6"))

# API Configuration
API_HOST = os.getenv("API_HOST", "127.0.0.1")
API_PORT = int(os.getenv("API_PORT", "8000"))

# Logging Configuration
LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")
LOG_FILE = os.getenv("LOG_FILE", "ai_system.log")