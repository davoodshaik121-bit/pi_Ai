"""
Check system status and restart if needed
"""
import subprocess
import sys
import time
import requests

def check_ollama():
    """Check if Ollama is running"""
    try:
        response = requests.get("http://localhost:11434/api/tags", timeout=5)
        if response.status_code == 200:
            models = response.json().get("models", [])
            tinyllama_found = any("tinyllama" in model["name"] for model in models)
            print(f"Ollama running: YES | Tiny Llama available: {tinyllama_found}")
            return tinyllama_found
        return False
    except:
        print("Ollama running: NO")
        return False

def check_api_server():
    """Check if API server is running"""
    try:
        response = requests.get("http://localhost:8000/", timeout=2)
        print("API Server running: YES")
        return True
    except:
        print("API Server running: NO")
        return False

def main():
    """Main check function"""
    print("System Status Check")
    print("=" * 20)
    
    ollama_ok = check_ollama()
    api_ok = check_api_server()
    
    if not ollama_ok:
        print("\nTo fix Ollama:")
        print("1. Run: ollama serve")
        print("2. Run: ollama pull tinyllama")
    
    if not api_ok:
        print("\nTo start API server:")
        print("Run: python main.py")
    
    if ollama_ok and api_ok:
        print("\nAll systems running! Test with: python cli_client.py")

if __name__ == "__main__":
    main()