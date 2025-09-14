import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  Paper, 
  TextField, 
  IconButton, 
  Stack, 
  Typography,
  CircularProgress,
  Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import ChatMessage from './ChatMessage';
import { ChatMessage as ChatMessageType } from '../../data/aiSystemMockData';

const ChatContainer = styled(Paper)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden'
}));

const MessagesContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(2),
  overflowY: 'auto',
  '&::-webkit-scrollbar': {
    width: 6,
  },
  '&::-webkit-scrollbar-track': {
    background: theme.palette.grey[100],
    borderRadius: 3,
  },
  '&::-webkit-scrollbar-thumb': {
    background: theme.palette.grey[300],
    borderRadius: 3,
    '&:hover': {
      background: theme.palette.grey[400],
    },
  },
}));

const InputContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: `1px solid ${theme.palette.divider}`
}));

const TypingIndicator = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  color: theme.palette.text.secondary
}));

interface ChatInterfaceProps {
  messages: ChatMessageType[];
  onSendMessage: (message: string) => Promise<void>;
  loading?: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  messages, 
  onSendMessage, 
  loading = false 
}) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (inputValue.trim() && !loading) {
      const message = inputValue.trim();
      setInputValue('');
      await onSendMessage(message);
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <ChatContainer elevation={1}>
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h6" color="primary">
          AI Assistant
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Ask me anything about the latest AI developments
        </Typography>
      </Box>

      <MessagesContainer>
        {messages.length === 0 ? (
          <Stack 
            spacing={2} 
            alignItems="center" 
            justifyContent="center" 
            sx={{ height: '100%', textAlign: 'center' }}
          >
            <Typography variant="h6" color="text.secondary">
              Welcome to AI Assistant
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Start a conversation by typing your question below
            </Typography>
          </Stack>
        ) : (
          messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}
        
        {loading && (
          <TypingIndicator>
            <CircularProgress size={16} />
            <Typography variant="body2">
              AI is thinking...
            </Typography>
          </TypingIndicator>
        )}
        
        <div ref={messagesEndRef} />
      </MessagesContainer>

      <InputContainer>
        <Stack direction="row" spacing={1} alignItems="flex-end">
          <TextField
            fullWidth
            multiline
            maxRows={4}
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
            variant="outlined"
            size="small"
          />
          <IconButton
            color="primary"
            onClick={handleSend}
            disabled={!inputValue.trim() || loading}
            sx={{ mb: 0.5 }}
          >
            <SendOutlinedIcon />
          </IconButton>
        </Stack>
      </InputContainer>
    </ChatContainer>
  );
};

export default ChatInterface;