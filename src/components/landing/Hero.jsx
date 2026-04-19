import React from 'react';
import { MousePointer2, ChevronRight, Cpu, Shield, Globe, Box } from 'lucide-react';

const Hero = ({ onNavigate }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Hero Content */}
        <div className="space-y-8 relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FF9F1C]/30 bg-[#FF9F1C]/10 text-[#FF9F1C] text-xs font-bold uppercase tracking-widest rounded-sm">
            <span className="w-2 h-2 rounded-full bg-[#FF9F1C] animate-pulse" />
            System Operational
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight uppercase tracking-tight">
            Tactical <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9F1C] to-orange-600">
              Whiteboarding
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#A0A0A0] max-w-lg leading-relaxed">
            Precision tools for engineers and architects. Zero distractions. Military-grade encryption. 
            The diagramming tool built for mission-critical workflows.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="button"
              onClick={() => onNavigate?.('signup')}
              className="bg-[#FF9F1C] hover:bg-[#e08b16] text-black px-8 py-4 font-bold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2"
            >
              Start Diagramming
              <MousePointer2 size={18} />
            </button>
            <button
              type="button"
              className="bg-transparent hover:bg-white/5 border border-[#444] text-white px-8 py-4 font-bold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2"
            >
              View Documentation
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Tech Specs */}
          <div className="pt-8 flex items-center gap-8 text-xs font-mono text-[#666] border-t border-white/5 mt-8">
            <div className="flex items-center gap-2">
              <Cpu size={14} />
              <span>RENDER_ENGINE: WEBGL</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={14} />
              <span>E2E_ENCRYPTED</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe size={14} />
              <span>LATENCY: &lt;10ms</span>
            </div>
          </div>
        </div>

        {/* Hero Visual / Mockup */}
        <div className="relative">
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-24 h-24 border-t-2 border-r-2 border-[#FF9F1C] rounded-tr-3xl opacity-50" />
          <div className="absolute -bottom-10 -left-10 w-24 h-24 border-b-2 border-l-2 border-[#FF9F1C] rounded-bl-3xl opacity-50" />
          
          {/* App Interface Mockup */}
          <div className="relative bg-[#2A2A2A] border border-[#444] rounded-sm p-2 shadow-2xl">
            {/* Header Bar */}
            <div className="h-8 bg-[#1C1C1C] flex items-center px-4 gap-2 mb-2 border-b border-[#444]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <div className="flex-1 text-center text-[10px] font-mono opacity-50">
                CONFIDENTIAL // PROJECT_ALPHA
              </div>
            </div>
            
            {/* Canvas Area */}
            <div className="bg-[#1C1C1C] aspect-[4/3] relative overflow-hidden rounded-sm">
              <div 
                className="absolute inset-0 opacity-20" 
                style={{ backgroundImage: 'radial-gradient(#555 1px, transparent 1px)', backgroundSize: '20px 20px' }} 
              />
              
              {/* Simulated Drawing */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                <path d="M50,150 L150,50 L250,150 L150,250 Z" fill="none" stroke="#FF9F1C" strokeWidth="2" />
                <rect x="280" y="120" width="80" height="60" rx="4" fill="none" stroke="#A0A0A0" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M250,150 L280,150" stroke="#FF9F1C" strokeWidth="2" />
                <circle cx="150" cy="150" r="4" fill="#FF9F1C" />
                <text x="130" y="270" fill="#FF9F1C" fontSize="10" fontFamily="monospace">NODE_01</text>
                <text x="290" y="195" fill="#A0A0A0" fontSize="10" fontFamily="monospace">SERVER_EXT</text>
              </svg>

              {/* Floating Tools */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 bg-[#2A2A2A] p-2 border border-[#444] rounded-sm shadow-lg">
                {[1, 2, 3, 4].map(i => (
                  <div 
                    key={i} 
                    className={`w-8 h-8 rounded-sm ${i === 1 ? 'bg-[#FF9F1C] text-black' : 'bg-[#1C1C1C] text-[#A0A0A0]'} flex items-center justify-center`}
                  >
                    <Box size={14} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
