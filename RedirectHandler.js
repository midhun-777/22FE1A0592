import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Paper, Typography, CircularProgress, Alert, Button } from '@mui/material';
import { Home as HomeIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import loggingMiddleware from './LoggingMiddleware';

const RedirectHandler = ({ shortenedUrls, updateUrlStats }) => {
  const { shortCode } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const redirect = async () => {
      try {
        setLoading(true);
        loggingMiddleware.info('Redirect attempt', { shortCode });

        // Find the URL with this shortCode
        const urlData = shortenedUrls.find(url => url.shortCode === shortCode);

        if (!urlData) {
          setError('Short URL not found');
          loggingMiddleware.error('Short URL not found', { shortCode });
          return;
        }

        // Check if URL has expired
        if (new Date() > urlData.expiresAt) {
          setError('This short URL has expired');
          loggingMiddleware.warn('Short URL expired', { shortCode, expiresAt: urlData.expiresAt });
          return;
        }

        // Simulate click tracking
        const clickData = {
          timestamp: new Date(),
          source: document.referrer || 'Direct',
          location: 'Unknown' // Would be determined from IP in a real application
        };

        // Update statistics
        updateUrlStats(shortCode, clickData);
        loggingMiddleware.info('Redirecting to long URL', { 
          shortCode, 
          longUrl: urlData.longUrl,
          clickData 
        });

        // Redirect after a brief delay to show feedback
        setTimeout(() => {
          window.location.href = urlData.longUrl;
        }, 1500);

      } catch (err) {
        setError('An error occurred during redirection');
        loggingMiddleware.error('Redirection error', { 
          shortCode, 
          error: err.message 
        });
      } finally {
        setLoading(false);
      }
    };

    redirect();
  }, [shortCode, shortenedUrls, updateUrlStats]);

  if (loading) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4, textAlign: 'center' }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <CircularProgress sx={{ mb: 2 }} />
          <Typography variant="h6">
            Redirecting...
          </Typography>
        </Paper>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
          <Button
            variant="contained"
            component={Link}
            to="/"
            startIcon={<HomeIcon />}
          >
            Back to Home
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4, textAlign: 'center' }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h6" gutterBottom>
          Redirecting you to the destination...
        </Typography>
        <Typography variant="body2" color="textSecondary">
          If you are not redirected automatically, please check your browser settings.
        </Typography>
      </Paper>
    </Container>
  );
};

export default RedirectHandler;