import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Stack, 
  Chip, 
  IconButton,
  Box,
  Collapse,
  Link
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Article } from '../../data/aiSystemMockData';
import { formatRelativeTime } from '../../utils/formatters';

const StyledCard = styled(Card)(({ theme }) => ({
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    boxShadow: theme.shadows[4],
    transform: 'translateY(-2px)'
  }
}));

const QueryChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.primary.light + '20',
  color: theme.palette.primary.main,
  fontWeight: 500,
  fontSize: '0.75rem'
}));

interface ArticleCardProps {
  article: Article;
  onCopy?: (content: string) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onCopy }) => {
  const [expanded, setExpanded] = useState(false);

  const handleExpandClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    setExpanded(!expanded);
  };

  const handleCopyClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onCopy) {
      onCopy(article.content);
    } else {
      navigator.clipboard.writeText(article.content);
    }
  };

  const handleOpenClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    window.open(article.url, '_blank');
  };

  return (
    <StyledCard>
      <CardContent>
        <Stack spacing={2}>
          {/* Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600,
                  lineHeight: 1.3,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical'
                }}
              >
                {article.title}
              </Typography>
            </Box>
            
            <Stack direction="row" spacing={0.5}>
              <IconButton size="small" onClick={handleCopyClick} title="Copy content">
                <ContentCopyIcon fontSize="small" />
              </IconButton>
              <IconButton size="small" onClick={handleOpenClick} title="Open in new tab">
                <OpenInNewIcon fontSize="small" />
              </IconButton>
              <IconButton size="small" onClick={handleExpandClick}>
                {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </IconButton>
            </Stack>
          </Stack>

          {/* Meta information */}
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
            <QueryChip label={article.query} size="small" />
            <Typography variant="caption" color="text.secondary">
              {formatRelativeTime(article.timestamp)}
            </Typography>
          </Stack>

          {/* Content preview */}
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: expanded ? 'none' : 3,
              WebkitBoxOrient: 'vertical',
              lineHeight: 1.5
            }}
          >
            {article.content}
          </Typography>

          {/* Expandable content */}
          <Collapse in={expanded}>
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                <strong>Source:</strong>
              </Typography>
              <Link 
                href={article.url} 
                target="_blank" 
                rel="noopener noreferrer"
                sx={{ 
                  fontSize: '0.875rem',
                  wordBreak: 'break-all',
                  color: 'primary.main'
                }}
              >
                {article.url}
              </Link>
            </Stack>
          </Collapse>
        </Stack>
      </CardContent>
    </StyledCard>
  );
};

export default ArticleCard;