# 🚀 Quick Start Guide

## Step 1: Install Dependencies
```bash
pip install -r requirements_free.txt
```

## Step 2: Start Ollama (if not running)
```bash
ollama serve
ollama pull tinyllama
```

## Step 3: Start AI System
```bash
python main.py
```

## Step 4: Test the System
```bash
python cli_client.py
```

## 🎯 That's it! Your free AI system is running!

### API Endpoints:
- http://localhost:8000/query (POST)
- http://localhost:8000/status (GET)
- http://localhost:8000/articles (GET)

### Features Running:
✅ Web crawling every 6 hours
✅ Auto fine-tuning weekly  
✅ Local Tiny Llama responses
✅ Free knowledge updates