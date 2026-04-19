import React from 'react';
import { Zap, Lock, Grid } from 'lucide-react';
import FeatureCard from './FeatureCard';

const FeatureGrid = () => {
  const features = [
    {
      icon: <Zap size={24} />,
      title: "Infinite Performance",
      desc: "WebGL-powered engine capable of rendering 100,000+ elements with zero lag."
    },
    {
      icon: <Lock size={24} />,
      title: "Military Encryption",
      desc: "End-to-end encryption for all collaborative sessions. Your data never leaves your control."
    },
    {
      icon: <Grid size={24} />,
      title: "Technical Precision",
      desc: "Snap-to-grid, intelligent alignment, and measurement tools for perfect diagrams."
    }
  ];

  return (
    <section className="py-24 relative border-t border-white/5 bg-[#181818]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white uppercase tracking-tight mb-4">
            Core Capabilities
          </h2>
          <div className="w-24 h-1 bg-[#FF9F1C] mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              desc={feature.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
