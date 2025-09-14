import React from 'react';
import { Box, Paper, Typography, Chip, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import { ChatMessage as ChatMessageType } from '../../data/aiSystemMockData';
import { formatRelativeTime } from '../../utils/formatters';

const MessageContainer = styled(Box)<{ isUser: boolean }>(({ theme, isUser }) => ({
  display: 'flex',
  justifyContent: isUser ? 'flex-end' : 'flex-start',
  marginBottom: theme.spacing(2),
  alignItems: 'flex-start',
  gap: theme.spacing(1)
}));

const MessageBubble = styled(Paper)<{ isUser: boolean }>(({ theme, isUser }) => ({
  padding: theme.spacing(1.5, 2),
  maxWidth: '70%',
  backgroundColor: isUser 
    ? theme.palette.primary.main 
    : theme.palette.background.paper,
  color: isUser 
    ? theme.palette.primary.contrastText 
    : theme.palette.text.primary,
  borderRadius: theme.spacing(2),
  ...(isUser && {
    borderBottomRightRadius: theme.spacing(0.5)
  }),
  ...(!isUser && {
    borderBottomLeftRadius: theme.spacing(0.5),
    border: `1px solid ${theme.palette.divider}`
  })
}));

const AvatarIcon = styled(Box)(({ theme }) => ({
  width: 32,
  height: 32,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.palette.grey[100],
  color: theme.palette.text.secondary,
  flexShrink: 0
}));

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.type === 'user';

  return (
    <MessageContainer isUser={isUser}>
      {!isUser && (
        <AvatarIcon>
          <SmartToyOutlinedIcon fontSize="small" />
        </AvatarIcon>
      )}
      
      <Stack spacing={1} sx={{ maxWidth: '70%' }}>
        <MessageBubble isUser={isUser}>
          <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>
            {message.content}
          </Typography>
          
          {message.context_used && (
            <Chip
              label="Context Used"
              size="small"
              sx={{ 
                mt: 1, 
                height: 20,
                fontSize: '0.75rem',
                backgroundColor: isUser ? 'rgba(255,255,255,0.2)' : 'primary.light',
                color: isUser ? 'inherit' : 'white'
              }}
            />
          )}
        </MessageBubble>
        
        <Typography 
          variant="caption" 
          color="text.secondary"
          sx={{ 
            alignSelf: isUser ? 'flex-end' : 'flex-start',
            px: 1
          }}
        >
          {formatRelativeTime(message.timestamp)}
        </Typography>
        
        {message.sources && message.sources.length > 0 && (
          <Stack direction="row" spacing={0.5} flexWrap="wrap">
            {message.sources.map((source, index) => (
              <Chip
                key={index}
                label={`Source ${index + 1}`}
                size="small"
                variant="outlined"
                sx={{ 
                  height: 20,
                  fontSize: '0.7rem',
                  cursor: 'pointer'
                }}
                onClick={() => window.open(source, '_blank')}
              />
            ))}
          </Stack>
        )}
      </Stack>
      
      {isUser && (
        <AvatarIcon>
          <Person2OutlinedIcon fontSize="small" />
        </AvatarIcon>
      )}
    </MessageContainer>
  );
};

export default ChatMessage;