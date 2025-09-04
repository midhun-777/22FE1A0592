import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Link as LinkIcon,
  CalendarToday as DateIcon,
  Schedule as TimeIcon,
  LocationOn as LocationIcon
} from '@mui/icons-material';
import { formatDate, formatDateTime } from '../utils/helpers';

const Statistics = ({ shortenedUrls }) => {
  const [expanded, setExpanded] = useState(false);

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const getLocationFromIP = () => {
    // In a real application, this would be determined from the IP address
    // For this demo, we'll return a random location
    const locations = ['New York, USA', 'London, UK', 'Tokyo, Japan', 'Sydney, Australia', 'Berlin, Germany'];
    return locations[Math.floor(Math.random() * locations.length)];
  };

  const getSourceFromReferrer = () => {
    // In a real application, this would be determined from the HTTP referrer
    // For this demo, we'll return a random source
    const sources = ['Direct', 'Google', 'Facebook', 'Twitter', 'Email'];
    return sources[Math.floor(Math.random() * sources.length)];
  };

  if (shortenedUrls.length === 0) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary">
            No shortened URLs yet. Create some to see statistics.
          </Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        URL Statistics
      </Typography>
      
      <Typography variant="body1" paragraph align="center" sx={{ mb: 4 }}>
        Analytics for your shortened URLs
      </Typography>

      {shortenedUrls.map((url, index) => (
        <Accordion
          key={index}
          expanded={expanded === `panel${index}`}
          onChange={handleAccordionChange(`panel${index}`)}
          sx={{ mb: 2 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
              <LinkIcon color="primary" />
              <Typography variant="h6">
                {window.location.origin}/{url.shortCode}
              </Typography>
              <Chip
                label={url.clicks + (url.clicks === 1 ? ' click' : ' clicks')}
                size="small"
                color="primary"
                variant="outlined"
              />
              <Chip
                label={new Date() > url.expiresAt ? 'Expired' : 'Active'}
                size="small"
                color={new Date() > url.expiresAt ? 'error' : 'success'}
                variant="outlined"
              />
            </Box>
          </AccordionSummary>
          
          <AccordionDetails>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Original URL: {url.longUrl}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
                <Chip
                  icon={<DateIcon />}
                  label={`Created: ${formatDate(url.createdAt)}`}
                  size="small"
                  variant="outlined"
                />
                <Chip
                  icon={<DateIcon />}
                  label={`Expires: ${formatDate(url.expiresAt)}`}
                  size="small"
                  variant="outlined"
                  color={new Date() > url.expiresAt ? 'error' : 'default'}
                />
              </Box>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            {url.clicks > 0 ? (
              <>
                <Typography variant="h6" gutterBottom>
                  Click Details
                </Typography>
                
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Timestamp</TableCell>
                        <TableCell>Source</TableCell>
                        <TableCell>Location</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {url.clickData.map((click, clickIndex) => (
                        <TableRow key={clickIndex}>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <TimeIcon sx={{ mr: 1, fontSize: '1rem' }} />
                              {formatDateTime(click.timestamp)}
                            </Box>
                          </TableCell>
                          <TableCell>{click.source}</TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <LocationIcon sx={{ mr: 1, fontSize: '1rem' }} />
                              {click.location}
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            ) : (
              <Typography variant="body2" color="textSecondary" align="center">
                No clicks yet for this URL
              </Typography>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </Container>
  );
};

export default Statistics;