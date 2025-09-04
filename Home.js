// Home.js
import React from 'react';
import UrlShortener from '../components/UrlShortener';

const Home = ({ shortenedUrls, addShortenedUrl }) => {
  return (
    <UrlShortener 
      shortenedUrls={shortenedUrls} 
      addShortenedUrl={addShortenedUrl} 
    />
  );
};

export default Home;