import React, { useState } from 'react';
import CodeTabs from './CodeTabs';
import IntegrationItem from './IntegrationItem';

const IntegrationSection = () => {
  const [activeCodeTab, setActiveCodeTab] = useState('react');

  const integrations = [
    {
      id: 'react',
      title: 'React Components',
      desc: 'Drop-in React components with full TypeScript definitions.'
    },
    {
      id: 'events',
      title: 'Real-time Hooks',
      desc: 'Subscribe to encrypted delta updates for custom backend logic.'
    },
    {
      id: 'config',
      title: 'JSON Configuration',
      desc: 'Declarative configuration for security levels and rendering engines.'
    }
  ];

  return (
    <section className="py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-start gap-12">
        
        {/* Code Tabs Panel */}
        <div className="lg:w-1/2 w-full">
          <CodeTabs activeTab={activeCodeTab} onTabChange={setActiveCodeTab} />
        </div>

        {/* Text Content */}
        <div className="lg:w-1/2 space-y-8 pt-4">
          <div>
            <h2 className="text-3xl font-bold text-white uppercase tracking-tight mb-4">
              Total System Control
            </h2>
            <p className="text-[#A0A0A0] text-lg leading-relaxed">
              Stealth Ops isn't just a tool; it's a programmable platform. Integrate our engine 
              directly into your secure environments with a few lines of code.
            </p>
          </div>

          <div className="space-y-6">
            {integrations.map((item) => (
              <IntegrationItem
                key={item.id}
                active={activeCodeTab === item.id}
                onClick={() => setActiveCodeTab(item.id)}
                title={item.title}
                desc={item.desc}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationSection;
