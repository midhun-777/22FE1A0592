import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import StatsPage from './pages/StatsPage';
import RedirectHandler from './components/RedirectHandler';
import loggingMiddleware from './components/LoggingMiddleware';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [shortenedUrls, setShortenedUrls] = useState([]);

  const addShortenedUrl = (newUrl) => {
    setShortenedUrls(prev => [...prev, newUrl]);
    loggingMiddleware.info('Added new shortened URL', newUrl);
  };

  const updateUrlStats = (shortCode, clickData) => {
    setShortenedUrls(prev => 
      prev.map(url => {
        if (url.shortCode === shortCode) {
          const updatedUrl = {
            ...url,
            clicks: url.clicks + 1,
            clickData: [...url.clickData, clickData]
          };
          loggingMiddleware.info('Updated URL statistics', updatedUrl);
          return updatedUrl;
        }
        return url;
      })
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="App">
          <Navigation />
          <Routes>
            <Route 
              path="/" 
              element={<Home shortenedUrls={shortenedUrls} addShortenedUrl={addShortenedUrl} />} 
            />
            <Route 
              path="/stats" 
              element={<StatsPage shortenedUrls={shortenedUrls} />} 
            />
            <Route 
              path="/:shortCode" 
              element={<RedirectHandler shortenedUrls={shortenedUrls} updateUrlStats={updateUrlStats} />} 
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;