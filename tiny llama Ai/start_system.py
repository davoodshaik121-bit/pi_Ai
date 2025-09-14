"""
Robust system starter with error handling
"""
import sys
import time
import requests
from main import main as start_main

def check_ollama():
    """Check Ollama availability"""
    try:
        response = requests.get("http://localhost:11434/api/tags", timeout=5)
        if response.status_code == 200:
            models = response.json().get("models", [])
            return any("tinyllama" in model["name"] for model in models)
        return False
    except:
        return False

def main():
    """Start system with checks"""
    print("Starting AI System...")
    print("=" * 25)
    
    # Check Ollama first
    if not check_ollama():
        print("ERROR: Ollama or Tiny Llama not available!")
        print("\nPlease run:")
        print("1. ollama serve")
        print("2. ollama pull tinyllama")
        print("\nThen restart this system.")
        input("Press Enter to exit...")
        return
    
    print("Ollama and Tiny Llama: OK")
    print("Starting AI system...")
    
    try:
        start_main()
    except KeyboardInterrupt:
        print("\nSystem stopped by user")
    except Exception as e:
        print(f"\nSystem error: {e}")
        input("Press Enter to exit...")

if __name__ == "__main__":
    main()