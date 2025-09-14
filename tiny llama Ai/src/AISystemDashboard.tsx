import React, { useState, useEffect } from 'react';
import { 
  Box, 
  CssBaseline, 
  ThemeProvider,
  useMediaQuery
} from '@mui/material';
import { styled } from '@mui/material/styles';
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import theme from './theme';
import Sidebar, { TabType } from './components/layout/Sidebar';
import Header from './components/layout/Header';
import ChatInterface from './components/chat/ChatInterface';
import SystemStatus from './components/dashboard/SystemStatus';
import ArticlesList from './components/articles/ArticlesList';
import LogViewer from './components/logs/LogViewer';
import SettingsPanel from './components/settings/SettingsPanel';
import { useAISystem } from './hooks/useAISystem';

const DRAWER_WIDTH = 260;

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const Main = styled('main')<{ open?: boolean }>(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  transition: theme.transitions.create('margin', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `-${DRAWER_WIDTH}px`,
  ...(open && {
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: 0,
  }),
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

interface AISystemDashboardProps {
  apiBaseUrl?: string;
  theme?: 'light' | 'dark' | 'auto';
  defaultTab?: TabType;
  enableRealTimeUpdates?: boolean;
  enableThemeToggle?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const AISystemDashboard: React.FC<AISystemDashboardProps> = ({
  apiBaseUrl = 'http://localhost:8000',
  theme: initialTheme = 'light',
  defaultTab = 'chat',
  enableRealTimeUpdates = true,
  enableThemeToggle = true,
  className,
  style
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>(defaultTab);
  const [isDarkMode, setIsDarkMode] = useState(initialTheme === 'dark');
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const {
    systemStatus,
    chatMessages,
    articles,
    systemLogs,
    settings,
    loading,
    queryAI,
    refreshSystemStatus,
    updateSettings,
    setChatMessages
  } = useAISystem();

  // Handle mobile responsiveness
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    } else {
      setSidebarOpen(true);
    }
  }, [isMobile]);

  const handleDrawerToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleThemeToggle = () => {
    if (enableThemeToggle) {
      setIsDarkMode(!isDarkMode);
    }
  };

  const handleSendMessage = async (message: string) => {
    await queryAI(message, true);
  };

  const handleCopyContent = (content: string) => {
    navigator.clipboard.writeText(content);
    // You could add a toast notification here
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'chat':
        return (
          <ChatInterface
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            loading={loading}
          />
        );
      case 'dashboard':
        return (
          <SystemStatus
            status={systemStatus}
            onRefresh={refreshSystemStatus}
            loading={loading}
          />
        );
      case 'articles':
        return (
          <ArticlesList
            articles={articles}
            onCopyContent={handleCopyContent}
          />
        );
      case 'logs':
        return (
          <LogViewer logs={systemLogs} />
        );
      case 'settings':
        return (
          <SettingsPanel
            settings={settings}
            onUpdateSettings={updateSettings}
            loading={loading}
          />
        );
      default:
        return null;
    }
  };

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <Box 
          sx={{ display: 'flex', height: '100vh' }} 
          className={className}
          style={style}
        >
          <CssBaseline />
          
          <Header
            onMenuClick={handleDrawerToggle}
            onThemeToggle={handleThemeToggle}
            isDarkMode={isDarkMode}
            systemStatus={systemStatus}
            currentTab={activeTab}
          />

          <Sidebar
            open={sidebarOpen}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            unprocessedCount={systemStatus.unprocessed_articles}
          />

          <Main open={sidebarOpen}>
            <DrawerHeader />
            <Box sx={{ height: 'calc(100vh - 64px - 48px)', overflow: 'hidden' }}>
              {renderTabContent()}
            </Box>
          </Main>
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default AISystemDashboard;