import React, { useState } from 'react';
import { 
  Box, 
  Paper, 
  TextField, 
  Stack, 
  Typography,
  Switch,
  FormControlLabel,
  Button,
  Divider,
  Alert,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SaveIcon from '@mui/icons-material/Save';
import RestoreIcon from '@mui/icons-material/Restore';
import { SystemSettings } from '../../data/aiSystemMockData';

const SettingsContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3)
}));

const SettingSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3)
}));

const SettingRow = styled(Stack)(({ theme }) => ({
  marginBottom: theme.spacing(2)
}));

interface SettingsPanelProps {
  settings: SystemSettings;
  onUpdateSettings: (settings: Partial<SystemSettings>) => Promise<boolean>;
  loading?: boolean;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ 
  settings, 
  onUpdateSettings, 
  loading = false 
}) => {
  const [localSettings, setLocalSettings] = useState<SystemSettings>(settings);
  const [hasChanges, setHasChanges] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSettingChange = (key: keyof SystemSettings, value: any) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
    setSaveStatus('idle');
  };

  const handleSave = async () => {
    try {
      const success = await onUpdateSettings(localSettings);
      if (success) {
        setHasChanges(false);
        setSaveStatus('success');
        setTimeout(() => setSaveStatus('idle'), 3000);
      } else {
        setSaveStatus('error');
      }
    } catch (error) {
      setSaveStatus('error');
    }
  };

  const handleReset = () => {
    setLocalSettings(settings);
    setHasChanges(false);
    setSaveStatus('idle');
  };

  return (
    <Box>
      {/* Header */}
      <Typography variant="h5" gutterBottom color="primary" fontWeight="bold">
        System Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Configure system parameters and automation settings
      </Typography>

      <SettingsContainer elevation={1}>
        <Stack spacing={3}>
          {/* Status Messages */}
          {saveStatus === 'success' && (
            <Alert severity="success">Settings saved successfully!</Alert>
          )}
          {saveStatus === 'error' && (
            <Alert severity="error">Failed to save settings. Please try again.</Alert>
          )}

          {/* Crawling Settings */}
          <SettingSection>
            <Typography variant="h6" gutterBottom color="primary">
              Web Crawling
            </Typography>
            
            <SettingRow direction="row" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="body1">Auto Crawling</Typography>
                <Typography variant="body2" color="text.secondary">
                  Automatically crawl for new articles
                </Typography>
              </Box>
              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.auto_crawl_enabled}
                    onChange={(e) => handleSettingChange('auto_crawl_enabled', e.target.checked)}
                  />
                }
                label=""
              />
            </SettingRow>

            <SettingRow>
              <TextField
                label="Search Interval (hours)"
                type="number"
                value={localSettings.search_interval_hours}
                onChange={(e) => handleSettingChange('search_interval_hours', parseInt(e.target.value))}
                helperText="How often to search for new articles"
                inputProps={{ min: 1, max: 168 }}
                fullWidth
              />
            </SettingRow>
          </SettingSection>

          <Divider />

          {/* Fine-tuning Settings */}
          <SettingSection>
            <Typography variant="h6" gutterBottom color="primary">
              Fine-tuning
            </Typography>
            
            <SettingRow direction="row" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="body1">Auto Fine-tuning</Typography>
                <Typography variant="body2" color="text.secondary">
                  Automatically fine-tune the model with new data
                </Typography>
              </Box>
              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.auto_fine_tune_enabled}
                    onChange={(e) => handleSettingChange('auto_fine_tune_enabled', e.target.checked)}
                  />
                }
                label=""
              />
            </SettingRow>

            <SettingRow>
              <TextField
                label="Fine-tune Threshold"
                type="number"
                value={localSettings.fine_tune_threshold}
                onChange={(e) => handleSettingChange('fine_tune_threshold', parseInt(e.target.value))}
                helperText="Number of new articles before triggering fine-tuning"
                inputProps={{ min: 10, max: 1000 }}
                fullWidth
              />
            </SettingRow>

            <SettingRow>
              <TextField
                label="Fine-tune Schedule (hours)"
                type="number"
                value={localSettings.fine_tune_schedule_hours}
                onChange={(e) => handleSettingChange('fine_tune_schedule_hours', parseInt(e.target.value))}
                helperText="How often to check for fine-tuning (168 = weekly)"
                inputProps={{ min: 1, max: 8760 }}
                fullWidth
              />
            </SettingRow>
          </SettingSection>

          <Divider />

          {/* System Settings */}
          <SettingSection>
            <Typography variant="h6" gutterBottom color="primary">
              System
            </Typography>
            
            <SettingRow>
              <FormControl fullWidth>
                <InputLabel>Log Level</InputLabel>
                <Select
                  value={localSettings.log_level}
                  onChange={(e) => handleSettingChange('log_level', e.target.value)}
                  label="Log Level"
                >
                  <MenuItem value="debug">Debug</MenuItem>
                  <MenuItem value="info">Info</MenuItem>
                  <MenuItem value="warning">Warning</MenuItem>
                  <MenuItem value="error">Error</MenuItem>
                  <MenuItem value="critical">Critical</MenuItem>
                </Select>
              </FormControl>
            </SettingRow>

            <SettingRow>
              <TextField
                label="Max Chat History"
                type="number"
                value={localSettings.max_chat_history}
                onChange={(e) => handleSettingChange('max_chat_history', parseInt(e.target.value))}
                helperText="Maximum number of chat messages to keep"
                inputProps={{ min: 10, max: 1000 }}
                fullWidth
              />
            </SettingRow>

            <SettingRow>
              <FormControl fullWidth>
                <InputLabel>Theme</InputLabel>
                <Select
                  value={localSettings.theme}
                  onChange={(e) => handleSettingChange('theme', e.target.value)}
                  label="Theme"
                >
                  <MenuItem value="light">Light</MenuItem>
                  <MenuItem value="dark">Dark</MenuItem>
                </Select>
              </FormControl>
            </SettingRow>
          </SettingSection>

          <Divider />

          {/* API Settings */}
          <SettingSection>
            <Typography variant="h6" gutterBottom color="primary">
              API Configuration
            </Typography>
            
            <SettingRow>
              <TextField
                label="API Host"
                value={localSettings.api_host}
                onChange={(e) => handleSettingChange('api_host', e.target.value)}
                helperText="API server host address"
                fullWidth
              />
            </SettingRow>

            <SettingRow>
              <TextField
                label="API Port"
                type="number"
                value={localSettings.api_port}
                onChange={(e) => handleSettingChange('api_port', parseInt(e.target.value))}
                helperText="API server port number"
                inputProps={{ min: 1000, max: 65535 }}
                fullWidth
              />
            </SettingRow>
          </SettingSection>

          {/* Action Buttons */}
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button
              variant="outlined"
              startIcon={<RestoreIcon />}
              onClick={handleReset}
              disabled={!hasChanges || loading}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSave}
              disabled={!hasChanges || loading}
            >
              Save Changes
            </Button>
          </Stack>
        </Stack>
      </SettingsContainer>
    </Box>
  );
};

export default SettingsPanel;