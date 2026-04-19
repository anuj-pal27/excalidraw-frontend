import React from 'react';
import { Box } from 'lucide-react';

const Footer = () => {
  const productLinks = ['Changelog', 'Roadmap', 'Download'];
  const legalLinks = ['Privacy Policy', 'Terms of Service', 'Security'];

  return (
    <footer className="border-t border-[#333] bg-[#161616] py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Box size={24} className="text-[#FF9F1C]" />
            <span className="text-white font-bold uppercase tracking-wider">Stealth.OPS</span>
          </div>
          <p className="text-sm opacity-60 max-w-xs">
            Secure, high-performance visual collaboration for technical teams. 
            Built for speed. Designed for silence.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-4 text-sm">Product</h4>
          <ul className="space-y-2 text-sm opacity-60">
            {productLinks.map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-[#FF9F1C]">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-4 text-sm">Legal</h4>
          <ul className="space-y-2 text-sm opacity-60">
            {legalLinks.map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-[#FF9F1C]">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-8 mt-12 border-t border-[#222] text-xs opacity-40 text-center font-mono">
        SYSTEM STATUS: ONLINE // © 2024 STEALTH OPS INC.
      </div>
    </footer>
  );
};

export default Footer;
