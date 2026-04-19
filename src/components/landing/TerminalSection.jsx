import React from 'react';
import { Terminal } from 'lucide-react';

const TerminalSection = () => {
  return (
    <section className="py-20 bg-[#161616] border-y border-[#333]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-4 flex items-center gap-3">
              <Terminal className="text-[#FF9F1C]" />
              Command Line Interface
            </h3>
            <p className="text-[#A0A0A0] mb-6">
              Automate your documentation pipeline. Export diagrams, audit security logs, 
              and manage team access directly from your terminal.
            </p>
            <div className="flex gap-4">
              <button className="text-[#FF9F1C] text-sm font-bold uppercase tracking-wider hover:underline decoration-[#FF9F1C] underline-offset-4">
                View CLI Docs
              </button>
              <button className="text-[#FF9F1C] text-sm font-bold uppercase tracking-wider hover:underline decoration-[#FF9F1C] underline-offset-4">
                NPM Registry
              </button>
            </div>
          </div>

          {/* Terminal Window */}
          <div className="w-full md:w-1/2 bg-black rounded-md border border-[#333] shadow-2xl overflow-hidden font-mono text-xs md:text-sm">
            <div className="bg-[#222] px-4 py-2 flex gap-2 border-b border-[#333]">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <div className="p-6 space-y-2 text-gray-300">
              <div className="flex">
                <span className="text-[#FF9F1C] mr-2">➜</span>
                <span>npm install -g @stealth/cli</span>
              </div>
              <div className="text-gray-500 pb-2">
                + @stealth/cli@2.4.0 <br/>
                added 14 packages in 0.8s
              </div>
              <div className="flex">
                <span className="text-[#FF9F1C] mr-2">➜</span>
                <span>stealth export --target=./docs --format=pdf</span>
              </div>
              <div className="text-gray-500 pb-2">
                Processing 4 files... <br/>
                [✓] architecture_v1.stealth <br/>
                [✓] network_topology.stealth <br/>
                Export complete.
              </div>
              <div className="flex animate-pulse">
                <span className="text-[#FF9F1C] mr-2">➜</span>
                <span className="w-2 h-4 bg-[#FF9F1C]"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TerminalSection;
