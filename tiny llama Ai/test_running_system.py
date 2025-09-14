"""
Test the currently running system
"""
import requests
import json

def test_system():
    """Test the running system"""
    print("Testing Running AI System")
    print("=" * 30)
    
    # Test API endpoints
    try:
        # Test root
        response = requests.get("http://localhost:8000/")
        print("Root endpoint: OK")
        print(f"Message: {response.json()['message']}")
        
        # Test status
        response = requests.get("http://localhost:8000/status")
        status = response.json()
        print(f"Status: {status['status']}")
        print(f"Model available: {status['model_available']}")
        print(f"Total articles: {status['total_articles']}")
        
        # Test AI query
        query_data = {
            "query": "What is artificial intelligence?",
            "include_context": False
        }
        response = requests.post("http://localhost:8000/query", json=query_data, timeout=30)
        result = response.json()
        print("\nAI Query Test:")
        print(f"Response: {result['response'][:200]}...")
        
        print("\nAll tests passed! System is working correctly.")
        print("You can now:")
        print("1. Visit http://localhost:8000 in your browser")
        print("2. Use the CLI: python cli_client.py")
        
    except Exception as e:
        print(f"Test failed: {e}")
        print("Make sure the system is running with: python main.py")

if __name__ == "__main__":
    test_system()