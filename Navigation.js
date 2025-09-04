import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from '@mui/material';
import { Link as LinkIcon, Analytics as AnalyticsIcon } from '@mui/icons-material';

const Navigation = () => {
  const location = useLocation();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          URL Shortener
        </Typography>
        <Box>
          <Button
            color="inherit"
            component={Link}
            to="/"
            startIcon={<LinkIcon />}
            variant={location.pathname === '/' ? 'outlined' : 'text'}
            sx={{ mr: 1 }}
          >
            Shortener
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/stats"
            startIcon={<AnalyticsIcon />}
            variant={location.pathname === '/stats' ? 'outlined' : 'text'}
          >
            Statistics
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;