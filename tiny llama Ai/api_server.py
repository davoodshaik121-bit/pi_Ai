"""
FastAPI server for the AI system
"""
from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from database import get_db, SearchResult, SystemLog
from ollama_client import OllamaClient
from logger import setup_logger
import config

logger = setup_logger(__name__)

app = FastAPI(title="Intelligent AI System", version="1.0.0")

# Pydantic models
class QueryRequest(BaseModel):
    query: str
    include_context: bool = True

class QueryResponse(BaseModel):
    response: str
    timestamp: datetime
    context_used: bool

class SearchResultResponse(BaseModel):
    id: int
    query: str
    title: str
    url: str
    timestamp: datetime

class SystemStatus(BaseModel):
    status: str
    model_available: bool
    total_articles: int
    unprocessed_articles: int

# Initialize Ollama client
ollama_client = OllamaClient()

@app.on_event("startup")
async def startup_event():
    """Initialize the system on startup"""
    logger.info("Starting AI system API server")
    
    # Check if model is available
    if not ollama_client.check_model_availability():
        logger.warning(f"Model {config.MODEL_NAME} not available, attempting to pull...")
        if not ollama_client.pull_model():
            logger.error("Failed to pull model")

@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "Intelligent AI System API", "version": "1.0.0"}

@app.post("/query", response_model=QueryResponse)
async def process_query(request: QueryRequest, db = Depends(get_db)):
    """Process user query and return AI response"""
    try:
        logger.info(f"Processing query: {request.query[:50]}...")
        
        context = None
        if request.include_context:
            # Get recent relevant articles for context
            recent_articles = db.query(SearchResult).filter(
                SearchResult.content.contains(request.query.split()[0])
            ).order_by(SearchResult.timestamp.desc()).limit(3).all()
            
            if recent_articles:
                context = "\n".join([
                    f"Recent information: {article.content[:200]}..."
                    for article in recent_articles
                ])
        
        # Generate response using Ollama
        response = ollama_client.generate_response(request.query, context)
        
        return QueryResponse(
            response=response,
            timestamp=datetime.utcnow(),
            context_used=context is not None
        )
        
    except Exception as e:
        logger.error(f"Error processing query: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/status", response_model=SystemStatus)
async def get_system_status(db = Depends(get_db)):
    """Get system status"""
    try:
        total_articles = db.query(SearchResult).count()
        unprocessed_articles = db.query(SearchResult).filter(SearchResult.processed == False).count()
        model_available = ollama_client.check_model_availability()
        
        return SystemStatus(
            status="running",
            model_available=model_available,
            total_articles=total_articles,
            unprocessed_articles=unprocessed_articles
        )
        
    except Exception as e:
        logger.error(f"Error getting system status: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/articles", response_model=List[SearchResultResponse])
async def get_recent_articles(limit: int = 10, db = Depends(get_db)):
    """Get recent articles"""
    try:
        articles = db.query(SearchResult).order_by(
            SearchResult.timestamp.desc()
        ).limit(limit).all()
        
        return [
            SearchResultResponse(
                id=article.id,
                query=article.query,
                title=article.title or "No title",
                url=article.url,
                timestamp=article.timestamp
            )
            for article in articles
        ]
        
    except Exception as e:
        logger.error(f"Error getting articles: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/logs")
async def get_recent_logs(limit: int = 50, db = Depends(get_db)):
    """Get recent system logs"""
    try:
        logs = db.query(SystemLog).order_by(
            SystemLog.timestamp.desc()
        ).limit(limit).all()
        
        return [
            {
                "level": log.level,
                "message": log.message,
                "module": log.module,
                "timestamp": log.timestamp
            }
            for log in logs
        ]
        
    except Exception as e:
        logger.error(f"Error getting logs: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host=config.API_HOST, port=config.API_PORT)