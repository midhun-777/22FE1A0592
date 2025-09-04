import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Box,
  Alert,
  Card,
  CardContent,
  Chip
} from '@mui/material';
import { Add as AddIcon, ContentCopy as CopyIcon } from '@mui/icons-material';
import loggingMiddleware from './LoggingMiddleware';
import { validateUrl, generateShortCode, formatDate } from '../utils/helpers';

const UrlShortener = ({ shortenedUrls, addShortenedUrl }) => {
  const [urls, setUrls] = useState([{ longUrl: '', validity: '', shortCode: '' }]);
  const [errors, setErrors] = useState([{}]);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);

    // Clear error for this field
    const newErrors = [...errors];
    if (newErrors[index] && newErrors[index][field]) {
      delete newErrors[index][field];
      setErrors(newErrors);
    }
  };

  const addUrlField = () => {
    if (urls.length < 5) {
      setUrls([...urls, { longUrl: '', validity: '', shortCode: '' }]);
      setErrors([...errors, {}]);
    }
  };

  const removeUrlField = (index) => {
    if (urls.length > 1) {
      const newUrls = urls.filter((_, i) => i !== index);
      setUrls(newUrls);
      const newErrors = errors.filter((_, i) => i !== index);
      setErrors(newErrors);
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = [];

    urls.forEach((url, index) => {
      const errorObj = {};

      // Validate URL
      if (!url.longUrl) {
        errorObj.longUrl = 'URL is required';
        isValid = false;
      } else if (!validateUrl(url.longUrl)) {
        errorObj.longUrl = 'Please enter a valid URL';
        isValid = false;
      }

      // Validate validity (if provided)
      if (url.validity && (isNaN(url.validity) || parseInt(url.validity) <= 0)) {
        errorObj.validity = 'Validity must be a positive number';
        isValid = false;
      }

      // Validate shortcode (if provided)
      if (url.shortCode) {
        if (!/^[a-zA-Z0-9_-]{1,20}$/.test(url.shortCode)) {
          errorObj.shortCode = 'Shortcode can only contain letters, numbers, hyphens, and underscores (max 20 chars)';
          isValid = false;
        }

        // Check for uniqueness
        const isDuplicate = shortenedUrls.some(
          existingUrl => existingUrl.shortCode === url.shortCode
        );
        if (isDuplicate) {
          errorObj.shortCode = 'This shortcode is already in use';
          isValid = false;
        }
      }

      newErrors[index] = errorObj;
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(false);

    if (validateForm()) {
      const newShortenedUrls = [];

      urls.forEach((url) => {
        if (url.longUrl) {
          const validityMinutes = url.validity ? parseInt(url.validity) : 30;
          const shortCode = url.shortCode || generateShortCode();
          const createdAt = new Date();
          const expiresAt = new Date(createdAt.getTime() + validityMinutes * 60000);

          const newUrl = {
            longUrl: url.longUrl,
            shortCode,
            createdAt,
            expiresAt,
            clicks: 0,
            clickData: []
          };

          newShortenedUrls.push(newUrl);
          addShortenedUrl(newUrl);
        }
      });

      setUrls([{ longUrl: '', validity: '', shortCode: '' }]);
      setErrors([{}]);
      setSuccess(true);
      
      loggingMiddleware.info('URLs shortened successfully', newShortenedUrls);
    } else {
      loggingMiddleware.warn('URL shortening form validation failed', { urls, errors });
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    loggingMiddleware.info('Copied to clipboard', { text });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          URL Shortener
        </Typography>
        
        <Typography variant="body1" paragraph align="center">
          Shorten up to 5 URLs at once. All fields are optional except for the URL.
        </Typography>

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            URLs shortened successfully!
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          {urls.map((url, index) => (
            <Box key={index} sx={{ mb: 3, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Long URL *"
                    variant="outlined"
                    value={url.longUrl}
                    onChange={(e) => handleInputChange(index, 'longUrl', e.target.value)}
                    error={!!errors[index]?.longUrl}
                    helperText={errors[index]?.longUrl}
                    placeholder="https://example.com"
                  />
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Validity (minutes)"
                    variant="outlined"
                    type="number"
                    value={url.validity}
                    onChange={(e) => handleInputChange(index, 'validity', e.target.value)}
                    error={!!errors[index]?.validity}
                    helperText={errors[index]?.validity || "Default: 30 minutes"}
                    inputProps={{ min: 1 }}
                  />
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Custom Shortcode"
                    variant="outlined"
                    value={url.shortCode}
                    onChange={(e) => handleInputChange(index, 'shortCode', e.target.value)}
                    error={!!errors[index]?.shortCode}
                    helperText={errors[index]?.shortCode || "Leave empty for auto-generation"}
                  />
                </Grid>
                
                {urls.length > 1 && (
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => removeUrlField(index)}
                    >
                      Remove
                    </Button>
                  </Grid>
                )}
              </Grid>
            </Box>
          ))}
          
          <Grid container spacing={2} justifyContent="center">
            {urls.length < 5 && (
              <Grid item>
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={addUrlField}
                >
                  Add Another URL
                </Button>
              </Grid>
            )}
            
            <Grid item>
              <Button
                type="submit"
                variant="contained"
                size="large"
              >
                Shorten URLs
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>

      {shortenedUrls.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" gutterBottom>
            Your Shortened URLs
          </Typography>
          
          {shortenedUrls.map((url, index) => (
            <Card key={index} sx={{ mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="h6">
                    {window.location.origin}/{url.shortCode}
                  </Typography>
                  <Button
                    size="small"
                    startIcon={<CopyIcon />}
                    onClick={() => copyToClipboard(`${window.location.origin}/${url.shortCode}`)}
                  >
                    Copy
                  </Button>
                </Box>
                
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Original: {url.longUrl}
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                  <Chip 
                    label={`Created: ${formatDate(url.createdAt)}`} 
                    size="small" 
                    variant="outlined" 
                  />
                  <Chip 
                    label={`Expires: ${formatDate(url.expiresAt)}`} 
                    size="small" 
                    variant="outlined" 
                    color={new Date() > url.expiresAt ? 'error' : 'default'}
                  />
                  <Chip 
                    label={`Clicks: ${url.clicks}`} 
                    size="small" 
                    variant="outlined" 
                  />
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Container>
  );
};

export default UrlShortener;