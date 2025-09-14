"""
Main entry point for the AI system
"""
import asyncio
import threading
import time
from database import create_tables
from scheduler import system_scheduler
from api_server import app
from ollama_client import OllamaClient
from logger import setup_logger
import config
import uvicorn

logger = setup_logger(__name__)

def initialize_system():
    """Initialize the AI system"""
    logger.info("Initializing AI System...")
    
    # Create database tables
    create_tables()
    logger.info("Database tables created")
    
    # Check Ollama and model availability
    ollama_client = OllamaClient()
    if not ollama_client.check_model_availability():
        logger.info("Tiny Llama model not found, attempting to pull...")
        if ollama_client.pull_model():
            logger.info("Tiny Llama model pulled successfully")
        else:
            logger.error("Failed to pull Tiny Llama model")
            return False
    else:
        logger.info("Tiny Llama model is available")
    
    return True

def start_api_server():
    """Start the FastAPI server"""
    logger.info(f"Starting API server on {config.API_HOST}:{config.API_PORT}")
    uvicorn.run(app, host=config.API_HOST, port=config.API_PORT, log_level="info")

def main():
    """Main function"""
    print("Intelligent AI System Starting...")
    print("=" * 50)
    
    # Initialize system
    if not initialize_system():
        print("System initialization failed")
        return
    
    print("System initialized successfully")
    
    # Start scheduler
    system_scheduler.start()
    print("Scheduler started")
    
    # Start API server in a separate thread
    api_thread = threading.Thread(target=start_api_server, daemon=True)
    api_thread.start()
    print("API server started")
    
    print("\nSystem is now running!")
    print(f"API available at: http://localhost:{config.API_PORT}")
    print("Endpoints:")
    print(f"  - Query AI: POST http://localhost:{config.API_PORT}/query")
    print(f"  - System Status: GET http://localhost:{config.API_PORT}/status")
    print(f"  - Recent Articles: GET http://localhost:{config.API_PORT}/articles")
    print(f"  - System Logs: GET http://localhost:{config.API_PORT}/logs")
    print("\nAutomated tasks:")
    print(f"  - Web crawling: every {config.SEARCH_INTERVAL_HOURS} hours")
    print(f"  - Fine-tuning: every {config.FINE_TUNE_SCHEDULE_HOURS} hours")
    print("\nPress Ctrl+C to stop the system")
    
    try:
        # Keep main thread alive
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nShutting down system...")
        system_scheduler.stop()
        print("System stopped")

if __name__ == "__main__":
    main()