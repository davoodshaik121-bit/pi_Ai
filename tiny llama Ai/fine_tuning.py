"""
Fine-tuning system for updating the model with new knowledge
"""
import json
import os
from typing import List, Dict
from datetime import datetime
from database import get_db_session, SearchResult, FineTuningData
from ollama_client import OllamaClient
from logger import setup_logger
import config

logger = setup_logger(__name__)

class FineTuningSystem:
    """System for fine-tuning the model with new knowledge"""
    
    def __init__(self):
        self.ollama_client = OllamaClient()
    
    def generate_training_data(self, articles: List[SearchResult]) -> List[Dict[str, str]]:
        """Generate prompt-response pairs from articles"""
        training_data = []
        db = get_db_session()
        
        try:
            for article in articles:
                if not article.content or len(article.content) < 100:
                    continue
                
                # Generate different types of prompts
                prompts = [
                    f"What is the latest news about {article.query}?",
                    f"Tell me about recent developments in {article.query}",
                    f"What are the key points about {article.title}?",
                    f"Summarize the latest information on {article.query}"
                ]
                
                # Create response with source attribution
                response = f"According to recent information from {article.url}, {article.content[:800]}..."
                
                for prompt in prompts:
                    training_pair = {
                        "prompt": prompt,
                        "response": response,
                        "source_url": article.url
                    }
                    training_data.append(training_pair)
                    
                    # Store in database
                    fine_tune_data = FineTuningData(
                        prompt=prompt,
                        response=response,
                        source_url=article.url
                    )
                    db.add(fine_tune_data)
                
                # Mark article as processed
                article.processed = True
                db.add(article)
            
            db.commit()
            logger.info(f"Generated {len(training_data)} training pairs from {len(articles)} articles")
            return training_data
            
        except Exception as e:
            logger.error(f"Error generating training data: {str(e)}")
            db.rollback()
            return []
        finally:
            db.close()
    
    def create_training_file(self, training_data: List[Dict[str, str]]) -> str:
        """Create JSONL training file"""
        try:
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"training_data_{timestamp}.jsonl"
            filepath = os.path.join("training_data", filename)
            
            # Create directory if it doesn't exist
            os.makedirs("training_data", exist_ok=True)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                for item in training_data:
                    json_line = json.dumps(item, ensure_ascii=False)
                    f.write(json_line + '\n')
            
            logger.info(f"Created training file: {filepath}")
            return filepath
            
        except Exception as e:
            logger.error(f"Error creating training file: {str(e)}")
            return ""
    
    def should_fine_tune(self) -> bool:
        """Check if fine-tuning should be triggered"""
        db = get_db_session()
        try:
            # Count unprocessed articles
            unprocessed_count = db.query(SearchResult).filter(SearchResult.processed == False).count()
            
            # Count unused training data
            unused_training_count = db.query(FineTuningData).filter(FineTuningData.used_in_training == False).count()
            
            should_tune = (unprocessed_count >= config.FINE_TUNE_THRESHOLD or 
                          unused_training_count >= config.FINE_TUNE_THRESHOLD)
            
            logger.info(f"Fine-tuning check - Unprocessed: {unprocessed_count}, "
                       f"Unused training: {unused_training_count}, Should tune: {should_tune}")
            
            return should_tune
            
        except Exception as e:
            logger.error(f"Error checking fine-tune condition: {str(e)}")
            return False
        finally:
            db.close()
    
    def perform_fine_tuning(self) -> bool:
        """Perform the fine-tuning process"""
        try:
            logger.info("Starting fine-tuning process")
            
            # Get unprocessed articles
            db = get_db_session()
            unprocessed_articles = db.query(SearchResult).filter(SearchResult.processed == False).all()
            db.close()
            
            if not unprocessed_articles:
                logger.info("No unprocessed articles found for fine-tuning")
                return True
            
            # Generate training data
            training_data = self.generate_training_data(unprocessed_articles)
            
            if not training_data:
                logger.warning("No training data generated")
                return False
            
            # Create training file
            training_file = self.create_training_file(training_data)
            
            if not training_file:
                logger.error("Failed to create training file")
                return False
            
            # Note: Actual fine-tuning with Ollama would require additional setup
            # This is a placeholder for the fine-tuning process
            logger.info("Fine-tuning process completed (placeholder implementation)")
            
            # Mark training data as used
            db = get_db_session()
            try:
                db.query(FineTuningData).filter(FineTuningData.used_in_training == False).update(
                    {"used_in_training": True}
                )
                db.commit()
            finally:
                db.close()
            
            return True
            
        except Exception as e:
            logger.error(f"Error in fine-tuning process: {str(e)}")
            return False