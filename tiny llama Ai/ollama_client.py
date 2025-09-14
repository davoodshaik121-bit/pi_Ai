"""
Ollama client for interacting with Tiny Llama model
"""
import requests
import json
from typing import Optional, Dict, Any
import config
from logger import setup_logger

logger = setup_logger(__name__)

class OllamaClient:
    """Client for interacting with Ollama API"""
    
    def __init__(self, base_url: str = config.OLLAMA_BASE_URL):
        self.base_url = base_url
        self.model_name = config.MODEL_NAME
    
    def generate_response(self, prompt: str, context: Optional[str] = None) -> str:
        """Generate response from Tiny Llama model"""
        try:
            # Prepare the full prompt with context if provided
            full_prompt = prompt
            if context:
                full_prompt = f"Context: {context}\n\nQuestion: {prompt}"
            
            payload = {
                "model": self.model_name,
                "prompt": full_prompt,
                "stream": False
            }
            
            response = requests.post(
                f"{self.base_url}/api/generate",
                json=payload,
                timeout=60
            )
            response.raise_for_status()
            
            result = response.json()
            logger.info(f"Generated response for prompt: {prompt[:50]}...")
            return result.get("response", "")
            
        except requests.exceptions.RequestException as e:
            logger.error(f"Ollama API error: {str(e)}")
            return "I'm sorry, I'm having trouble processing your request right now."
        except Exception as e:
            logger.error(f"Unexpected error in generate_response: {str(e)}")
            return "An unexpected error occurred."
    
    def check_model_availability(self) -> bool:
        """Check if the model is available"""
        try:
            response = requests.get(f"{self.base_url}/api/tags")
            response.raise_for_status()
            
            models = response.json().get("models", [])
            available_models = [model["name"] for model in models]
            
            # Check for exact match or partial match
            is_available = any(self.model_name in model_name for model_name in available_models)
            logger.info(f"Model {self.model_name} availability: {is_available}")
            logger.info(f"Available models: {available_models}")
            return is_available
            
        except Exception as e:
            logger.error(f"Error checking model availability: {str(e)}")
            return False
    
    def pull_model(self) -> bool:
        """Pull the model if not available"""
        try:
            logger.info(f"Pulling model: {self.model_name}")
            payload = {"name": self.model_name}
            
            response = requests.post(
                f"{self.base_url}/api/pull",
                json=payload,
                timeout=300
            )
            response.raise_for_status()
            
            logger.info(f"Successfully pulled model: {self.model_name}")
            return True
            
        except Exception as e:
            logger.error(f"Error pulling model: {str(e)}")
            return False