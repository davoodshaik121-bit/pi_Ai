// Mock data for the AI system UI components

// Status and state enums for the AI system UI
export enum SystemStatus {
  RUNNING = 'running',
  STOPPED = 'stopped',
  ERROR = 'error',
  LOADING = 'loading'
}

export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error',
  CRITICAL = 'critical'
}

export enum ChatMessageType {
  USER = 'user',
  AI = 'ai',
  SYSTEM = 'system'
}

export enum ConnectionStatus {
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
  CONNECTING = 'connecting'
}

// Type definitions for the AI system UI data structures
export interface ChatMessage {
  id: number;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: string;
  context_used?: boolean;
  sources?: string[];
}

export interface SystemStatusData {
  status: 'running' | 'stopped' | 'error' | 'loading';
  model_available: boolean;
  total_articles: number;
  unprocessed_articles: number;
  last_crawl?: string;
  next_crawl?: string;
  fine_tune_progress?: number;
  uptime?: string;
}

export interface Article {
  id: number;
  query: string;
  title: string;
  url: string;
  content: string;
  timestamp: string;
}

export interface SystemLog {
  id: number;
  level: 'debug' | 'info' | 'warning' | 'error' | 'critical';
  message: string;
  module: string;
  timestamp: string;
}

export interface SystemSettings {
  search_interval_hours: number;
  fine_tune_threshold: number;
  fine_tune_schedule_hours: number;
  api_host: string;
  api_port: number;
  log_level: 'debug' | 'info' | 'warning' | 'error' | 'critical';
  auto_crawl_enabled: boolean;
  auto_fine_tune_enabled: boolean;
  max_chat_history: number;
  theme: 'light' | 'dark';
}

// System status data
export const mockSystemStatus: SystemStatusData = {
  status: "running" as const,
  model_available: true,
  total_articles: 1247,
  unprocessed_articles: 23,
  last_crawl: "2024-01-15T10:30:00Z",
  next_crawl: "2024-01-15T16:30:00Z",
  fine_tune_progress: 0,
  uptime: "2d 14h 32m"
};

// Chat messages data
export const mockChatMessages: ChatMessage[] = [
  {
    id: 1,
    type: "user" as const,
    content: "What are the latest developments in AI?",
    timestamp: "2024-01-15T14:20:00Z"
  },
  {
    id: 2,
    type: "ai" as const,
    content: "According to recent information, there have been several significant AI developments including advances in large language models, computer vision breakthroughs, and new applications in healthcare and robotics. The latest research shows improvements in model efficiency and reduced computational requirements.",
    timestamp: "2024-01-15T14:20:15Z",
    context_used: true,
    sources: ["https://techcrunch.com/ai-news", "https://reddit.com/r/artificial"]
  },
  {
    id: 3,
    type: "user" as const,
    content: "Tell me more about the healthcare applications",
    timestamp: "2024-01-15T14:22:00Z"
  },
  {
    id: 4,
    type: "ai" as const,
    content: "AI applications in healthcare are expanding rapidly. Recent developments include AI-powered diagnostic tools that can detect diseases earlier, personalized treatment recommendations based on patient data, and robotic surgery assistants that improve precision. There's also significant progress in drug discovery using AI to identify potential compounds faster.",
    timestamp: "2024-01-15T14:22:18Z",
    context_used: true,
    sources: ["https://medtech.com/ai-healthcare"]
  }
];

// Recent articles data
export const mockArticles: Article[] = [
  {
    id: 1,
    query: "artificial intelligence news",
    title: "Revolutionary AI Model Achieves Human-Level Performance",
    url: "https://techcrunch.com/ai-breakthrough-2024",
    content: "A new AI model has demonstrated unprecedented capabilities in reasoning and problem-solving, marking a significant milestone in artificial intelligence development...",
    timestamp: "2024-01-15T12:00:00Z"
  },
  {
    id: 2,
    query: "machine learning breakthrough",
    title: "New Machine Learning Algorithm Reduces Training Time by 90%",
    url: "https://arxiv.org/ml-efficiency-paper",
    content: "Researchers have developed a novel training algorithm that dramatically reduces the computational resources required for machine learning model training...",
    timestamp: "2024-01-15T10:45:00Z"
  },
  {
    id: 3,
    query: "AI technology updates",
    title: "OpenAI Announces Major Updates to GPT Architecture",
    url: "https://openai.com/blog/gpt-updates",
    content: "OpenAI has released details about significant improvements to their GPT architecture, focusing on better reasoning capabilities and reduced hallucinations...",
    timestamp: "2024-01-15T09:30:00Z"
  },
  {
    id: 4,
    query: "deep learning research",
    title: "Deep Learning Breakthrough in Computer Vision",
    url: "https://nature.com/computer-vision-ai",
    content: "New research demonstrates how deep learning models can now achieve better-than-human accuracy in complex visual recognition tasks...",
    timestamp: "2024-01-15T08:15:00Z"
  },
  {
    id: 5,
    query: "artificial intelligence news",
    title: "AI Ethics Guidelines Updated by Leading Tech Companies",
    url: "https://ai-ethics.org/guidelines-2024",
    content: "Major technology companies have collaborated to establish new ethical guidelines for AI development and deployment...",
    timestamp: "2024-01-14T16:20:00Z"
  }
];

// System logs data
export const mockSystemLogs: SystemLog[] = [
  {
    id: 1,
    level: "info" as const,
    message: "Web crawling completed. Found 12 new articles",
    module: "free_web_scraper",
    timestamp: "2024-01-15T14:30:00Z"
  },
  {
    id: 2,
    level: "info" as const,
    message: "AI query processed successfully",
    module: "api_server",
    timestamp: "2024-01-15T14:20:15Z"
  },
  {
    id: 3,
    level: "info" as const,
    message: "Database tables created",
    module: "database",
    timestamp: "2024-01-15T14:00:00Z"
  },
  {
    id: 4,
    level: "warning" as const,
    message: "Fine-tuning threshold approaching (85/100 articles)",
    module: "fine_tuning",
    timestamp: "2024-01-15T13:45:00Z"
  },
  {
    id: 5,
    level: "error" as const,
    message: "Failed to scrape RSS feed: timeout",
    module: "free_web_scraper",
    timestamp: "2024-01-15T13:30:00Z"
  }
];

// Settings data
export const mockSettings: SystemSettings = {
  search_interval_hours: 6,
  fine_tune_threshold: 100,
  fine_tune_schedule_hours: 168,
  api_host: "127.0.0.1",
  api_port: 8000,
  log_level: "info" as const,
  auto_crawl_enabled: true,
  auto_fine_tune_enabled: true,
  max_chat_history: 50,
  theme: "light" as const
};