# Smart AI Assistant

Fast, intelligent AI with live data and memory.

## ✨ Features

- **Smart Responses** - Uses Llama3.2 3B for quality answers
- **Live Data** - Real-time crypto prices, news, and current info
- **Memory** - Remembers conversation context
- **Auto-Learning** - Continuously improves knowledge
- **Fast Search** - 2-3 second response time
- **Clean Output** - Professional, formatted responses

## 🚀 Quick Start

**Option 1: Auto Setup & Run**
```bash
python run.py
```

**Option 2: Manual Setup**
```bash
python setup.py
python ai_assistant.py
```

## 💬 Usage

**Basic Chat:**
```
You: What is machine learning?
🧠 [Uses built-in knowledge - fast response]

You: Bitcoin price today
🔍 Getting live data...
✅ Live data found
Bitcoin: $43,250.50 USD (24h: +2.5%)
🌐 25 concepts | 3 memories
```

**Commands:**
- `auto` - Toggle auto-learning mode
- `stats` - Show AI statistics  
- `quit` - Exit

## 🧠 How It Works

### Smart Search Detection
- **Basic questions** → Uses AI knowledge (fast)
- **Current info** → Searches web (live data)
- **Prices/news** → Always gets latest data

### Memory System
- Remembers last 10 conversations
- Learns concepts from interactions
- Saves knowledge automatically

### Live Data Sources
- **Crypto**: CoinGecko API for real prices
- **General**: DuckDuckGo instant answers
- **Fast**: 2-3 second response time

## 📁 Files

- `run.py` - Quick launcher (recommended)
- `ai_assistant.py` - Main AI application
- `setup.py` - Installation script
- `requirements.txt` - Dependencies
- `ai_memory.pkl` - Saved memory (auto-created)

## 🔧 Requirements

- Python 3.7+
- Ollama installed
- Internet connection (for live data)

## 🎯 Examples

**General Knowledge (No Search):**
```
You: Explain photosynthesis
AI: Photosynthesis is the process by which plants...
🧠 25 concepts | 3 memories
```

**Live Data (Web Search):**
```
You: Latest AI news
🔍 Getting live data...
✅ Live data found
AI: Recent AI developments include...
*Live data: January 15, 2025*
🌐 26 concepts | 4 memories
```

**Crypto Prices:**
```
You: Bitcoin price
🔍 Getting live data...
✅ Live data found
Bitcoin: $43,250.50 USD (24h: +2.5%)
Ethereum: $2,650.25 USD (24h: +1.8%)
*Live data: January 15, 2025*
🌐 27 concepts | 5 memories
```

## 🤖 Auto-Learning

Enable with `auto` command:
- Saves memory every 5 minutes
- Learns from all interactions
- Builds knowledge over time
- Runs in background

## 🛠️ Troubleshooting

**Ollama not found:**
- Install from https://ollama.ai
- Restart terminal

**Slow responses:**
- Check internet connection
- Restart AI with `python ai_assistant.py`

**Memory issues:**
- Delete `ai_memory.pkl` to reset
- Restart AI

## 📊 Performance

- **Response Time**: 2-3 seconds
- **Memory Usage**: Low (saves to disk)
- **Model Size**: 3B parameters (fast)
- **Live Data**: Real-time APIs

Your AI is now optimized for speed, accuracy, and real-time information!
