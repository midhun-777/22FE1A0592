// StatsPage.js
import React from 'react';
import Statistics from '../components/Statistics';

const StatsPage = ({ shortenedUrls }) => {
  return <Statistics shortenedUrls={shortenedUrls} />;
};

export default StatsPage;