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
  Pagination,
  Alert,
  InputAdornment
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import ArticleCard from './ArticleCard';
import { Article } from '../../data/aiSystemMockData';

const FilterContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2)
}));

const ArticlesGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(3)
}));

interface ArticlesListProps {
  articles: Article[];
  onCopyContent?: (content: string) => void;
}

const ArticlesList: React.FC<ArticlesListProps> = ({ articles, onCopyContent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'timestamp' | 'title'>('timestamp');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterQuery, setFilterQuery] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Get unique queries for filter
  const uniqueQueries = useMemo(() => {
    const queries = articles.map(article => article.query);
    return Array.from(new Set(queries));
  }, [articles]);

  // Filter and sort articles
  const filteredAndSortedArticles = useMemo(() => {
    let filtered = articles;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply query filter
    if (filterQuery !== 'all') {
      filtered = filtered.filter(article => article.query === filterQuery);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === 'timestamp') {
        comparison = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      } else {
        comparison = a.title.localeCompare(b.title);
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [articles, searchTerm, filterQuery, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedArticles.length / itemsPerPage);
  const paginatedArticles = filteredAndSortedArticles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (_: React.ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page);
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    if (onCopyContent) {
      onCopyContent(content);
    }
  };

  return (
    <Box>
      {/* Header */}
      <Typography variant="h5" gutterBottom color="primary" fontWeight="bold">
        Articles Browser
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Browse and search through collected articles from various sources
      </Typography>

      {/* Filters */}
      <FilterContainer elevation={1}>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              placeholder="Search articles..."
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
            
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Filter by Query</InputLabel>
              <Select
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                label="Filter by Query"
                startAdornment={<FilterListIcon sx={{ mr: 1, color: 'action.active' }} />}
              >
                <MenuItem value="all">All Queries</MenuItem>
                {uniqueQueries.map((query) => (
                  <MenuItem key={query} value={query}>
                    {query}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <Stack direction="row" spacing={2}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Sort by</InputLabel>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'timestamp' | 'title')}
                label="Sort by"
              >
                <MenuItem value="timestamp">Date</MenuItem>
                <MenuItem value="title">Title</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Order</InputLabel>
              <Select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                label="Order"
              >
                <MenuItem value="desc">Newest First</MenuItem>
                <MenuItem value="asc">Oldest First</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Stack>
      </FilterContainer>

      {/* Results */}
      {filteredAndSortedArticles.length === 0 ? (
        <Alert severity="info" sx={{ mb: 3 }}>
          No articles found matching your criteria.
        </Alert>
      ) : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Showing {paginatedArticles.length} of {filteredAndSortedArticles.length} articles
          </Typography>

          <ArticlesGrid>
            {paginatedArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onCopy={handleCopy}
              />
            ))}
          </ArticlesGrid>

          {/* Pagination */}
          {totalPages > 1 && (
            <Stack direction="row" justifyContent="center">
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

export default ArticlesList;