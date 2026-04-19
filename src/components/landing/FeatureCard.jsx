import React from 'react';
import { Box } from 'lucide-react';

const FeatureCard = ({ icon, title, desc }) => (
  <div className="group p-8 bg-[#222] border border-[#333] hover:border-[#FF9F1C] transition-colors relative overflow-hidden rounded-sm">
    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
      <Box size={64} />
    </div>
    <div className="w-12 h-12 bg-[#333] flex items-center justify-center text-[#FF9F1C] mb-6 group-hover:bg-[#FF9F1C] group-hover:text-black transition-colors rounded-sm">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{title}</h3>
    <p className="text-[#A0A0A0] leading-relaxed">{desc}</p>
  </div>
);

export default FeatureCard;
