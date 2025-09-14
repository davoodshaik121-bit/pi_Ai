import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton,
  Stack,
  Chip,
  Box
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { SystemStatusData } from '../../data/aiSystemMockData';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  borderBottom: `1px solid ${theme.palette.divider}`,
  boxShadow: 'none'
}));

const StatusChip = styled(Chip)<{ status: string }>(({ theme, status }) => ({
  backgroundColor: status === 'running' ? theme.palette.success.light + '20' : theme.palette.error.light + '20',
  color: status === 'running' ? theme.palette.success.main : theme.palette.error.main,
  fontWeight: 500,
  '& .MuiChip-icon': {
    color: 'inherit'
  }
}));

interface HeaderProps {
  onMenuClick: () => void;
  onThemeToggle: () => void;
  isDarkMode: boolean;
  systemStatus: SystemStatusData;
  currentTab: string;
}

const Header: React.FC<HeaderProps> = ({ 
  onMenuClick, 
  onThemeToggle, 
  isDarkMode, 
  systemStatus,
  currentTab 
}) => {
  const getTabTitle = (tab: string) => {
    switch (tab) {
      case 'chat':
        return 'AI Chat';
      case 'dashboard':
        return 'System Dashboard';
      case 'articles':
        return 'Articles Browser';
      case 'logs':
        return 'System Logs';
      case 'settings':
        return 'Settings';
      default:
        return 'AI System';
    }
  };

  return (
    <StyledAppBar position="fixed">
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={onMenuClick}
          edge="start"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          {getTabTitle(currentTab)}
        </Typography>

        <Stack direction="row" spacing={2} alignItems="center">
          {/* System Status */}
          <StatusChip
            icon={systemStatus.status === 'running' ? <CheckCircleIcon /> : <ErrorIcon />}
            label={systemStatus.status === 'running' ? 'Online' : 'Offline'}
            status={systemStatus.status}
            size="small"
          />

          {/* Model Status */}
          <Chip
            label={systemStatus.model_available ? 'Model Ready' : 'Model Loading'}
            color={systemStatus.model_available ? 'success' : 'warning'}
            size="small"
            variant="outlined"
          />

          {/* Article Count */}
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Typography variant="body2" color="text.secondary">
              {systemStatus.total_articles} articles
            </Typography>
          </Box>

          {/* Theme Toggle */}
          <IconButton
            color="inherit"
            onClick={onThemeToggle}
            aria-label="toggle theme"
          >
            {isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Stack>
      </Toolbar>
    </StyledAppBar>
  );
};

export default Header;