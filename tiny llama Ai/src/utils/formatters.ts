import { LogLevel, SystemStatus } from '../data/aiSystemMockData';

export const formatTimestamp = (timestamp: string | Date): string => {
  const date = new Date(timestamp);
  return date.toLocaleString();
};

export const formatRelativeTime = (timestamp: string | Date): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
  return `${Math.floor(diffMins / 1440)}d ago`;
};

export const formatLogLevel = (level: LogLevel): string => {
  return level.toUpperCase();
};

export const formatArticleCount = (count: number): string => {
  if (count < 1000) return count.toString();
  if (count < 1000000) return `${(count / 1000).toFixed(1)}K`;
  return `${(count / 1000000).toFixed(1)}M`;
};

export const formatSystemStatus = (status: SystemStatus): string => {
  switch (status) {
    case SystemStatus.RUNNING:
      return 'Running';
    case SystemStatus.STOPPED:
      return 'Stopped';
    case SystemStatus.ERROR:
      return 'Error';
    case SystemStatus.LOADING:
      return 'Loading';
    default:
      return 'Unknown';
  }
};