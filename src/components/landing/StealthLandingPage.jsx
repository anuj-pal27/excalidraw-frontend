import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import FeatureGrid from './FeatureGrid';
import IntegrationSection from './IntegrationSection';
import TerminalSection from './TerminalSection';
import Footer from './Footer';

const StealthLandingPage = () => {
  return (
    <div className="min-h-screen bg-[#1C1C1C] text-[#A0A0A0] font-sans selection:bg-[#FF9F1C] selection:text-black overflow-x-hidden">
      
      {/* Technical Grid Background */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#A0A0A0 1px, transparent 1px), linear-gradient(90deg, #A0A0A0 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <Navbar />
      <Hero />
      <FeatureGrid />
      <IntegrationSection />
      <TerminalSection />
      <Footer />
    </div>
  );
};

export default StealthLandingPage;
