import React from 'react';
import Hero from '../components/Hero';
import QuoteWidget from '../components/QuoteWidget';
import About from '../components/About';

const HomePage = () => {
  return (
    <div className="pt-8">
      <Hero />
      <QuoteWidget />
      <About />
    </div>
  );
};

export default HomePage;
