import React from 'react';
import Hero from '../components/sections/Hero';
import FleetShowcase from '../components/sections/FleetShowcase';
import Services from '../components/sections/Services';
import InteriorShowcase from '../components/sections/InteriorShowcase';
import TrustBuilders from '../components/sections/TrustBuilders';
import CallToAction from '../components/sections/CallToAction';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <FleetShowcase />
      <Services />
      <InteriorShowcase />
      <TrustBuilders />
      <CallToAction />
    </>
  );
};

export default Home;