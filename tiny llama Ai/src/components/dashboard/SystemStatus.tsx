import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Stack, 
  Chip, 
  IconButton,
  Box,
  LinearProgress
} from '@mui/material';
import { styled } from '@mui/material/styles';
import RefreshIcon from '@mui/icons-material/Refresh';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { SystemStatusData } from '../../data/aiSystemMockData';
import { formatRelativeTime, formatArticleCount } from '../../utils/formatters';

const StatusCard = styled(Card)(({ theme }) => ({
  height: '100%',
  transition: 'box-shadow 0.3s ease',
  '&:hover': {
    boxShadow: theme.shadows[4]
  }
}));

const MetricCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(2),
  textAlign: 'center',
  background: `linear-gradient(135deg, ${theme.palette.primary.light}20, ${theme.palette.primary.main}10)`,
  border: `1px solid ${theme.palette.primary.light}40`
}));

const StatusIndicator = styled(Box)<{ status: string }>(({ theme, status }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  color: status === 'running' ? theme.palette.success.main : 
         status === 'error' ? theme.palette.error.main : 
         theme.palette.warning.main
}));

interface SystemStatusProps {
  status: SystemStatusData;
  onRefresh?: () => void;
  loading?: boolean;
}

const SystemStatus: React.FC<SystemStatusProps> = ({ 
  status, 
  onRefresh, 
  loading = false 
}) => {
  const getStatusIcon = (statusValue: string) => {
    switch (statusValue) {
      case 'running':
        return <CheckCircleOutlinedIcon fontSize="small" />;
      case 'error':
        return <ErrorOutlineIcon fontSize="small" />;
      default:
        return <ErrorOutlineIcon fontSize="small" />;
    }
  };

  const getStatusColor = (statusValue: string) => {
    switch (statusValue) {
      case 'running':
        return 'success';
      case 'error':
        return 'error';
      default:
        return 'warning';
    }
  };

  return (
    <StatusCard>
      <CardContent>
        <Stack spacing={3}>
          {/* Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" color="primary">
              System Status
            </Typography>
            <IconButton 
              onClick={onRefresh} 
              disabled={loading}
              size="small"
            >
              <RefreshIcon />
            </IconButton>
          </Stack>

          {/* Main Status */}
          <Stack spacing={2}>
            <StatusIndicator status={status.status}>
              {getStatusIcon(status.status)}
              <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
                {status.status}
              </Typography>
              <Chip 
                label={status.model_available ? 'Model Ready' : 'Model Unavailable'}
                color={status.model_available ? 'success' : 'error'}
                size="small"
              />
            </StatusIndicator>

            {status.uptime && (
              <Typography variant="body2" color="text.secondary">
                Uptime: {status.uptime}
              </Typography>
            )}
          </Stack>

          {/* Metrics Grid */}
          <Stack direction="row" spacing={2}>
            <MetricCard sx={{ flex: 1 }}>
              <Typography variant="h4" color="primary" fontWeight="bold">
                {formatArticleCount(status.total_articles)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Articles
              </Typography>
            </MetricCard>

            <MetricCard sx={{ flex: 1 }}>
              <Typography variant="h4" color="warning.main" fontWeight="bold">
                {status.unprocessed_articles}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Unprocessed
              </Typography>
            </MetricCard>
          </Stack>

          {/* Crawling Info */}
          {status.last_crawl && (
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Last crawl: {formatRelativeTime(status.last_crawl)}
              </Typography>
              {status.next_crawl && (
                <Typography variant="body2" color="text.secondary">
                  Next crawl: {formatRelativeTime(status.next_crawl)}
                </Typography>
              )}
            </Stack>
          )}

          {/* Fine-tuning Progress */}
          {status.fine_tune_progress !== undefined && status.fine_tune_progress > 0 && (
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Fine-tuning Progress
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={status.fine_tune_progress} 
                sx={{ height: 8, borderRadius: 4 }}
              />
              <Typography variant="caption" color="text.secondary" align="center">
                {status.fine_tune_progress}%
              </Typography>
            </Stack>
          )}
        </Stack>
      </CardContent>
    </StatusCard>
  );
};

export default SystemStatus;