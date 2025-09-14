"""
Setup script for the AI system
"""
import subprocess
import sys
import os

def install_requirements():
    """Install required packages"""
    print("📦 Installing requirements...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements_free.txt"])
        print("✅ Requirements installed successfully")
        return True
    except subprocess.CalledProcessError:
        print("❌ Failed to install requirements")
        return False

def check_ollama():
    """Check if Ollama is running"""
    print("🔍 Checking Ollama...")
    try:
        import requests
        response = requests.get("http://localhost:11434/api/tags", timeout=5)
        if response.status_code == 200:
            print("✅ Ollama is running")
            return True
        else:
            print("❌ Ollama is not responding")
            return False
    except:
        print("❌ Ollama is not running. Please start Ollama first.")
        return False

def main():
    """Main setup function"""
    print("🤖 AI System Setup")
    print("=" * 30)
    
    # Install requirements
    if not install_requirements():
        return
    
    # Check Ollama
    if not check_ollama():
        print("\n💡 To start Ollama:")
        print("1. Install Ollama from https://ollama.ai/")
        print("2. Run: ollama serve")
        print("3. Run: ollama pull tinyllama")
        return
    
    print("\n🚀 Setup complete! You can now run:")
    print("python main.py")

if __name__ == "__main__":
    main()