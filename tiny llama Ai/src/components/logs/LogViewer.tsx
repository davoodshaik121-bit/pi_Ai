import React, { useState, useMemo } from 'react';
import { 
  Box, 
  Paper, 
  TextField, 
  Stack, 
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  List,
  ListItem,
  Chip,
  Pagination,
  Alert,
  InputAdornment
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import BugReportIcon from '@mui/icons-material/BugReport';
import { SystemLog } from '../../data/aiSystemMockData';
import { formatTimestamp } from '../../utils/formatters';

const FilterContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2)
}));

const LogEntry = styled(ListItem)(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.divider}`,
  padding: theme.spacing(1.5, 2),
  '&:last-child': {
    borderBottom: 'none'
  }
}));

const LogMessage = styled(Typography)(({ theme }) => ({
  fontFamily: '"Fira Code", "Monaco", "Consolas", monospace',
  fontSize: '0.875rem',
  lineHeight: 1.4,
  wordBreak: 'break-word'
}));

interface LogViewerProps {
  logs: SystemLog[];
}

const LogViewer: React.FC<LogViewerProps> = ({ logs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Get unique modules for filter
  const uniqueModules = useMemo(() => {
    const modules = logs.map(log => log.module);
    return Array.from(new Set(modules)).filter(Boolean);
  }, [logs]);

  // Filter logs
  const filteredLogs = useMemo(() => {
    let filtered = logs;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(log =>
        log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.module.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply level filter
    if (levelFilter !== 'all') {
      filtered = filtered.filter(log => log.level === levelFilter);
    }

    // Apply module filter
    if (moduleFilter !== 'all') {
      filtered = filtered.filter(log => log.module === moduleFilter);
    }

    // Sort by timestamp (newest first)
    return filtered.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [logs, searchTerm, levelFilter, moduleFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (_: React.ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page);
  };

  const getLogIcon = (level: string) => {
    switch (level) {
      case 'error':
      case 'critical':
        return <ErrorOutlineIcon fontSize="small" />;
      case 'warning':
        return <WarningAmberIcon fontSize="small" />;
      case 'debug':
        return <BugReportIcon fontSize="small" />;
      default:
        return <InfoOutlinedIcon fontSize="small" />;
    }
  };

  const getLogColor = (level: string): 'error' | 'warning' | 'info' | 'default' => {
    switch (level) {
      case 'error':
      case 'critical':
        return 'error';
      case 'warning':
        return 'warning';
      case 'debug':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      {/* Header */}
      <Typography variant="h5" gutterBottom color="primary" fontWeight="bold">
        System Logs
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Monitor system activities and troubleshoot issues
      </Typography>

      {/* Filters */}
      <FilterContainer elevation={1}>
        <Stack spacing={2}>
          <TextField
            fullWidth
            placeholder="Search logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              )
            }}
            size="small"
          />
          
          <Stack direction="row" spacing={2}>
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Log Level</InputLabel>
              <Select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                label="Log Level"
                startAdornment={<FilterListIcon sx={{ mr: 1, color: 'action.active' }} />}
              >
                <MenuItem value="all">All Levels</MenuItem>
                <MenuItem value="debug">Debug</MenuItem>
                <MenuItem value="info">Info</MenuItem>
                <MenuItem value="warning">Warning</MenuItem>
                <MenuItem value="error">Error</MenuItem>
                <MenuItem value="critical">Critical</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Module</InputLabel>
              <Select
                value={moduleFilter}
                onChange={(e) => setModuleFilter(e.target.value)}
                label="Module"
              >
                <MenuItem value="all">All Modules</MenuItem>
                {uniqueModules.map((module) => (
                  <MenuItem key={module} value={module}>
                    {module}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Stack>
      </FilterContainer>

      {/* Results */}
      {filteredLogs.length === 0 ? (
        <Alert severity="info" sx={{ mb: 3 }}>
          No logs found matching your criteria.
        </Alert>
      ) : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Showing {paginatedLogs.length} of {filteredLogs.length} log entries
          </Typography>

          <Paper elevation={1}>
            <List disablePadding>
              {paginatedLogs.map((log) => (
                <LogEntry key={log.id}>
                  <Stack spacing={1} sx={{ width: '100%' }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Chip
                        icon={getLogIcon(log.level)}
                        label={log.level.toUpperCase()}
                        color={getLogColor(log.level)}
                        size="small"
                        sx={{ minWidth: 80 }}
                      />
                      <Chip
                        label={log.module}
                        variant="outlined"
                        size="small"
                      />
                      <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                        {formatTimestamp(log.timestamp)}
                      </Typography>
                    </Stack>
                    
                    <LogMessage variant="body2">
                      {log.message}
                    </LogMessage>
                  </Stack>
                </LogEntry>
              ))}
            </List>
          </Paper>

          {/* Pagination */}
          {totalPages > 1 && (
            <Stack direction="row" justifyContent="center" sx={{ mt: 3 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Stack>
          )}
        </>
      )}
    </Box>
  );
};

export default LogViewer;