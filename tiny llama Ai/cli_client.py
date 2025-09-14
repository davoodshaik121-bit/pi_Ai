"""
Simple CLI client for testing the AI system
"""
import requests
import json
from datetime import datetime

class CLIClient:
    """Command line interface for the AI system"""
    
    def __init__(self, base_url="http://localhost:8000"):
        self.base_url = base_url
    
    def query_ai(self, question: str, include_context: bool = True):
        """Send query to AI system"""
        try:
            response = requests.post(
                f"{self.base_url}/query",
                json={"query": question, "include_context": include_context},
                timeout=30
            )
            response.raise_for_status()
            return response.json()
        except Exception as e:
            return {"error": str(e)}
    
    def get_status(self):
        """Get system status"""
        try:
            response = requests.get(f"{self.base_url}/status")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            return {"error": str(e)}
    
    def get_articles(self, limit=5):
        """Get recent articles"""
        try:
            response = requests.get(f"{self.base_url}/articles?limit={limit}")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            return {"error": str(e)}

def main():
    """Main CLI function"""
    client = CLIClient()
    
    print("🤖 AI System CLI Client")
    print("=" * 30)
    
    while True:
        print("\nOptions:")
        print("1. Ask AI a question")
        print("2. Check system status")
        print("3. View recent articles")
        print("4. Exit")
        
        choice = input("\nEnter your choice (1-4): ").strip()
        
        if choice == "1":
            question = input("\nEnter your question: ").strip()
            if question:
                print("\n🤔 Thinking...")
                result = client.query_ai(question)
                
                if "error" in result:
                    print(f"❌ Error: {result['error']}")
                else:
                    print(f"\n🤖 AI Response:")
                    print(f"{result['response']}")
                    print(f"\n📅 Timestamp: {result['timestamp']}")
                    print(f"🔍 Context used: {result['context_used']}")
        
        elif choice == "2":
            print("\n📊 Checking system status...")
            status = client.get_status()
            
            if "error" in status:
                print(f"❌ Error: {status['error']}")
            else:
                print(f"Status: {status['status']}")
                print(f"Model available: {status['model_available']}")
                print(f"Total articles: {status['total_articles']}")
                print(f"Unprocessed articles: {status['unprocessed_articles']}")
        
        elif choice == "3":
            print("\n📰 Recent articles...")
            articles = client.get_articles()
            
            if isinstance(articles, dict) and "error" in articles:
                print(f"❌ Error: {articles['error']}")
            else:
                for i, article in enumerate(articles, 1):
                    print(f"\n{i}. {article['title']}")
                    print(f"   URL: {article['url']}")
                    print(f"   Query: {article['query']}")
                    print(f"   Time: {article['timestamp']}")
        
        elif choice == "4":
            print("\n👋 Goodbye!")
            break
        
        else:
            print("\n❌ Invalid choice. Please try again.")

if __name__ == "__main__":
    main()