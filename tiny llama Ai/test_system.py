"""
Test script for the AI system
"""
import requests
import time
import json

def test_ollama():
    """Test Ollama connection"""
    try:
        response = requests.get("http://localhost:11434/api/tags", timeout=5)
        if response.status_code == 200:
            models = response.json().get("models", [])
            tinyllama_found = any("tinyllama" in model["name"] for model in models)
            print(f"✅ Ollama connected - Tiny Llama available: {tinyllama_found}")
            return tinyllama_found
        return False
    except:
        print("❌ Ollama not accessible")
        return False

def test_api_server():
    """Test API server"""
    try:
        response = requests.get("http://localhost:8000/", timeout=5)
        if response.status_code == 200:
            print("✅ API server running")
            return True
        return False
    except:
        print("❌ API server not running")
        return False

def test_query():
    """Test AI query"""
    try:
        data = {"query": "Hello, how are you?", "include_context": False}
        response = requests.post("http://localhost:8000/query", json=data, timeout=30)
        if response.status_code == 200:
            result = response.json()
            print(f"✅ Query test passed - Response: {result['response'][:50]}...")
            return True
        return False
    except:
        print("❌ Query test failed")
        return False

def main():
    """Main test function"""
    print("🧪 Testing AI System")
    print("=" * 25)
    
    # Test Ollama
    if not test_ollama():
        print("Please ensure Ollama is running with tinyllama model")
        return
    
    # Test API server
    if not test_api_server():
        print("Please start the main system: python main.py")
        return
    
    # Test query
    test_query()
    
    print("\n🎉 All tests completed!")

if __name__ == "__main__":
    main()