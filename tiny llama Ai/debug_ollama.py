"""
Debug Ollama model availability
"""
import requests
import json

def debug_ollama():
    """Debug Ollama setup"""
    print("Debugging Ollama Setup")
    print("=" * 25)
    
    try:
        # Check Ollama API
        response = requests.get("http://localhost:11434/api/tags")
        if response.status_code == 200:
            data = response.json()
            models = data.get("models", [])
            
            print(f"Ollama is running: YES")
            print(f"Available models: {len(models)}")
            
            for model in models:
                print(f"  - {model['name']} (size: {model.get('size', 'unknown')})")
            
            # Test tinyllama specifically
            tinyllama_models = [m for m in models if 'tinyllama' in m['name'].lower()]
            if tinyllama_models:
                print(f"\nTiny Llama models found: {len(tinyllama_models)}")
                for model in tinyllama_models:
                    print(f"  - {model['name']}")
                    
                # Test generation with first tinyllama model
                test_model = tinyllama_models[0]['name']
                print(f"\nTesting generation with: {test_model}")
                
                payload = {
                    "model": test_model,
                    "prompt": "Hello, how are you?",
                    "stream": False
                }
                
                gen_response = requests.post("http://localhost:11434/api/generate", json=payload, timeout=30)
                if gen_response.status_code == 200:
                    result = gen_response.json()
                    print(f"Generation test: SUCCESS")
                    print(f"Response: {result.get('response', '')[:100]}...")
                else:
                    print(f"Generation test: FAILED ({gen_response.status_code})")
            else:
                print("\nNo Tiny Llama models found!")
                print("Run: ollama pull tinyllama")
        else:
            print(f"Ollama API error: {response.status_code}")
    
    except Exception as e:
        print(f"Error: {e}")
        print("Make sure Ollama is running: ollama serve")

if __name__ == "__main__":
    debug_ollama()