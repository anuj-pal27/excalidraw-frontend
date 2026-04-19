import React, { useState, useEffect } from 'react';
import { ArrowRight, Box, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Features', 'Security', 'Enterprise', 'Docs'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b border-white/5 
      ${isScrolled ? 'bg-[#1C1C1C]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-[#FF9F1C] flex items-center justify-center text-black font-bold text-xl rounded-sm transition-transform group-hover:scale-105">
            <Box size={24} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold tracking-wider uppercase text-lg leading-none">
              Stealth<span className="text-[#FF9F1C]">.OPS</span>
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase opacity-60">System v2.0</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
          {navItems.map((item) => (
            <a key={item} href="#" className="hover:text-white transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#FF9F1C] transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button className="flex items-center gap-2 bg-[#2A2A2A] hover:bg-[#333] border border-[#444] text-white px-5 py-2.5 text-sm font-bold uppercase tracking-wider rounded-sm transition-all hover:border-[#FF9F1C] group">
            Launch App
            <ArrowRight size={16} className="text-[#FF9F1C] transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#1C1C1C] border-b border-[#444] p-6 flex flex-col gap-4">
          {navItems.map((item) => (
            <a key={item} href="#" className="text-lg font-medium text-white block py-2 border-b border-white/5">
              {item}
            </a>
          ))}
          <button className="mt-4 w-full bg-[#FF9F1C] text-black font-bold py-3 uppercase tracking-wider">
            Launch App
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
