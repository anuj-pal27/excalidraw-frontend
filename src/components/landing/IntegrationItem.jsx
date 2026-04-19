import React from 'react';

const IntegrationItem = ({ active, onClick, title, desc }) => (
  <div 
    onClick={onClick}
    className={`p-4 border-l-2 cursor-pointer transition-all duration-300
      ${active 
        ? 'border-[#FF9F1C] bg-[#FF9F1C]/5 pl-6' 
        : 'border-[#333] hover:border-[#666] hover:bg-white/5'}
    `}
  >
    <h4 className={`font-bold uppercase tracking-wide text-sm mb-1 ${active ? 'text-[#FF9F1C]' : 'text-white'}`}>
      {title}
    </h4>
    <p className="text-sm text-[#888]">{desc}</p>
  </div>
);

export default IntegrationItem;
