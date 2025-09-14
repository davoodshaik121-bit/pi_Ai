import { useState, useEffect, useCallback } from 'react';
import { 
  ChatMessage, 
  SystemStatusData, 
  Article, 
  SystemLog, 
  SystemSettings,
  mockSystemStatus,
  mockChatMessages,
  mockArticles,
  mockSystemLogs,
  mockSettings
} from '../data/aiSystemMockData';

// Custom hook for AI system data management
export const useAISystem = () => {
  const [systemStatus, setSystemStatus] = useState<SystemStatusData>(mockSystemStatus);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [articles, setArticles] = useState<Article[]>(mockArticles);
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>(mockSystemLogs);
  const [settings, setSettings] = useState<SystemSettings>(mockSettings);
  const [loading, setLoading] = useState(false);

  // Simulate API calls with mock data
  const queryAI = useCallback(async (query: string, includeContext = true) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newMessage: ChatMessage = {
      id: chatMessages.length + 1,
      type: 'user',
      content: query,
      timestamp: new Date().toISOString()
    };
    
    const aiResponse: ChatMessage = {
      id: chatMessages.length + 2,
      type: 'ai',
      content: `I understand you're asking about "${query}". Based on the latest information I have, this is an interesting topic that involves multiple aspects. Let me provide you with a comprehensive response based on current knowledge.`,
      timestamp: new Date().toISOString(),
      context_used: includeContext,
      sources: includeContext ? ['https://example.com/source1', 'https://example.com/source2'] : undefined
    };
    
    setChatMessages(prev => [...prev, newMessage, aiResponse]);
    setLoading(false);
    
    return aiResponse;
  }, [chatMessages.length]);

  const refreshSystemStatus = useCallback(async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    // In real implementation, this would fetch from API
    setSystemStatus(prev => ({
      ...prev,
      total_articles: prev.total_articles + Math.floor(Math.random() * 5),
      unprocessed_articles: Math.max(0, prev.unprocessed_articles - Math.floor(Math.random() * 3))
    }));
    setLoading(false);
  }, []);

  const updateSettings = useCallback(async (newSettings: Partial<SystemSettings>) => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setSettings(prev => ({ ...prev, ...newSettings }));
    setLoading(false);
    return true;
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update system metrics
      if (Math.random() > 0.8) {
        setSystemStatus(prev => ({
          ...prev,
          total_articles: prev.total_articles + 1,
          unprocessed_articles: prev.unprocessed_articles + (Math.random() > 0.5 ? 1 : 0)
        }));
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return {
    systemStatus,
    chatMessages,
    articles,
    systemLogs,
    settings,
    loading,
    queryAI,
    refreshSystemStatus,
    updateSettings,
    setChatMessages,
    setArticles,
    setSystemLogs
  };
};