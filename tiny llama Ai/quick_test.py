"""
Quick test of the running AI system
"""
import requests
import json

def test_system():
    """Test all system endpoints"""
    base_url = "http://localhost:8000"
    
    print("Testing AI System...")
    
    # Test 1: Root endpoint
    try:
        response = requests.get(f"{base_url}/")
        print(f"Root endpoint OK: {response.json()['message']}")
    except Exception as e:
        print(f"Root endpoint failed: {e}")
    
    # Test 2: System status
    try:
        response = requests.get(f"{base_url}/status")
        status = response.json()
        print(f"Status OK: {status['status']} | Model: {status['model_available']}")
    except Exception as e:
        print(f"Status check failed: {e}")
    
    # Test 3: AI Query
    try:
        query_data = {
            "query": "Hello! Tell me about artificial intelligence.",
            "include_context": False
        }
        response = requests.post(f"{base_url}/query", json=query_data, timeout=30)
        result = response.json()
        print(f"AI Query successful!")
        print(f"Response: {result['response'][:100]}...")
    except Exception as e:
        print(f"AI Query failed: {e}")
    
    # Test 4: Articles
    try:
        response = requests.get(f"{base_url}/articles")
        articles = response.json()
        print(f"Articles endpoint OK: {len(articles)} articles found")
    except Exception as e:
        print(f"Articles check failed: {e}")

if __name__ == "__main__":
    test_system()