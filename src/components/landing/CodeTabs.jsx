import React from 'react';
import { Code, Wifi, Terminal } from 'lucide-react';

const codeSnippets = {
  react: `import { StealthCanvas } from '@stealth/core';

// Initialize High-Performance Canvas
const App = () => (
  <StealthCanvas
    mode="dark"
    security={Level.MAX}
    onMount={(core) => {
      core.loadModules(['crypto', 'webgl']);
    }}
  />
);`,
  events: `import { Events } from '@stealth/realtime';

// Listen for encrypted diffs
channel.on('sync:delta', (payload) => {
  const decrypted = Decrypt(payload, PRIVATE_KEY);
  console.log('Incoming Vector:', decrypted.vectorId);
  // > Incoming Vector: VEC_99482_AX
});`,
  config: `{
  "render_engine": "webgl_v2",
  "encryption": "AES-256-GCM",
  "collaborators": {
    "max_active": 50,
    "cursor_smoothing": true
  },
  "export": {
    "format": "svg",
    "background": "transparent"
  }
}`
};

const tabs = [
  { id: 'react', label: 'App.jsx', icon: <Code size={14} /> },
  { id: 'events', label: 'Events.ts', icon: <Wifi size={14} /> },
  { id: 'config', label: 'Config.json', icon: <Terminal size={14} /> }
];

const CodeTabs = ({ activeTab, onTabChange }) => {
  const highlightCode = (code) => {
    return code
      .replace(/import|const|from/g, '<span class="text-purple-400">$&</span>')
      .replace(/'[^']*'/g, '<span class="text-yellow-300">$&</span>')
      .replace(/"[^"]*"/g, '<span class="text-green-300">$&</span>')
      .replace(/\/\/.*/g, '<span class="text-gray-500 italic">$&</span>')
      .replace(/StealthCanvas|App|Events|Level|Decrypt/g, '<span class="text-[#FF9F1C] font-bold">$&</span>');
  };

  return (
    <div className="border border-[#444] bg-[#222] p-1 rounded-sm shadow-2xl">
      {/* Tabs Header */}
      <div className="flex border-b border-white/5 bg-[#1C1C1C]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 text-xs font-mono transition-colors
              ${activeTab === tab.id 
                ? 'bg-[#222] text-[#FF9F1C] border-t-2 border-[#FF9F1C]' 
                : 'text-[#666] hover:text-[#A0A0A0] border-t-2 border-transparent'}
            `}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Code Content */}
      <div className="bg-[#1C1C1C] p-6 min-h-[300px] overflow-x-auto">
        <pre className="font-mono text-sm leading-relaxed">
          <code 
            className="language-javascript"
            dangerouslySetInnerHTML={{ 
              __html: highlightCode(codeSnippets[activeTab])
            }} 
          />
        </pre>
      </div>
    </div>
  );
};

export default CodeTabs;
