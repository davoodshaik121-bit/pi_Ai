import React from 'react';
import { 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText,
  Typography,
  Box,
  Divider,
  Chip
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ChatBubbleOutlinedIcon from '@mui/icons-material/ChatBubbleOutlined';
import BentoOutlinedIcon from '@mui/icons-material/BentoOutlined';
import FeedOutlinedIcon from '@mui/icons-material/FeedOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';

const DRAWER_WIDTH = 260;

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  width: DRAWER_WIDTH,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: DRAWER_WIDTH,
    boxSizing: 'border-box',
    borderRight: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper
  }
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3, 2),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  borderBottom: `1px solid ${theme.palette.divider}`
}));

const NavList = styled(List)(({ theme }) => ({
  padding: theme.spacing(1, 0)
}));

const NavItem = styled(ListItemButton)<{ active?: boolean }>(({ theme, active }) => ({
  margin: theme.spacing(0.5, 1),
  borderRadius: theme.spacing(1),
  '&:hover': {
    backgroundColor: theme.palette.primary.light + '15'
  },
  ...(active && {
    backgroundColor: theme.palette.primary.light + '25',
    color: theme.palette.primary.main,
    '& .MuiListItemIcon-root': {
      color: theme.palette.primary.main
    }
  })
}));

export type TabType = 'chat' | 'dashboard' | 'articles' | 'logs' | 'settings';

interface SidebarProps {
  open: boolean;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  unprocessedCount?: number;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  open, 
  activeTab, 
  onTabChange, 
  unprocessedCount = 0 
}) => {
  const navigationItems = [
    {
      id: 'chat' as TabType,
      label: 'AI Chat',
      icon: <ChatBubbleOutlinedIcon />,
      description: 'Chat with AI assistant'
    },
    {
      id: 'dashboard' as TabType,
      label: 'Dashboard',
      icon: <BentoOutlinedIcon />,
      description: 'System overview'
    },
    {
      id: 'articles' as TabType,
      label: 'Articles',
      icon: <FeedOutlinedIcon />,
      description: 'Browse collected articles',
      badge: unprocessedCount > 0 ? unprocessedCount : undefined
    },
    {
      id: 'logs' as TabType,
      label: 'System Logs',
      icon: <StorageOutlinedIcon />,
      description: 'View system logs'
    },
    {
      id: 'settings' as TabType,
      label: 'Settings',
      icon: <SettingsOutlinedIcon />,
      description: 'System configuration'
    }
  ];

  return (
    <StyledDrawer variant="persistent" anchor="left" open={open}>
      {/* Logo/Header */}
      <LogoContainer>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            backgroundColor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}
        >
          <SmartToyOutlinedIcon />
        </Box>
        <Box>
          <Typography variant="h6" fontWeight="bold" color="primary">
            AI System
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Intelligent Assistant
          </Typography>
        </Box>
      </LogoContainer>

      {/* Navigation */}
      <NavList>
        {navigationItems.map((item) => (
          <ListItem key={item.id} disablePadding>
            <NavItem
              active={activeTab === item.id}
              onClick={() => onTabChange(item.id)}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.label}
                secondary={item.description}
                primaryTypographyProps={{
                  fontSize: '0.9rem',
                  fontWeight: activeTab === item.id ? 600 : 400
                }}
                secondaryTypographyProps={{
                  fontSize: '0.75rem'
                }}
              />
              {item.badge && (
                <Chip
                  label={item.badge}
                  size="small"
                  color="primary"
                  sx={{ 
                    height: 20,
                    fontSize: '0.7rem',
                    fontWeight: 'bold'
                  }}
                />
              )}
            </NavItem>
          </ListItem>
        ))}
      </NavList>

      <Box sx={{ flexGrow: 1 }} />

      {/* Footer */}
      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
        <Typography variant="caption" color="text.secondary" align="center" display="block">
          Powered by Tiny Llama
        </Typography>
        <Typography variant="caption" color="text.secondary" align="center" display="block">
          v1.0.0
        </Typography>
      </Box>
    </StyledDrawer>
  );
};

export default Sidebar;