import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PhoneCall, Smartphone, ShieldCheck, Menu, X, ArrowRight, User } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
  onLoginClick: () => void;
}

export default function Navbar({ onBookClick, onLoginClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#about' },
    { name: 'Fleet', href: '#popular-services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Blog', href: '#news' },
    { name: 'Contact', href: '#footer' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top Banner (hidden on scroll to compress view, visible at top) */}
      <div 
        className={`bg-[#052827]/85 border-b border-slate-800/40 text-slate-300 text-xs py-2 px-4 sm:px-8 flex justify-between items-center transition-all duration-300 overflow-hidden ${
          isScrolled ? 'h-0 py-0 opacity-0 border-none' : 'h-8 opacity-100'
        }`}
      >
        <div className="flex items-center gap-6">
          <a href="tel:+911234567890" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <PhoneCall className="h-3.5 w-3.5 text-[#13B8A6]" />
            <span className="text-slate-400 font-medium hidden sm:inline">24/7 Support:</span>
            <span className="font-semibold text-white">+91 1234 567 890</span>
          </a>
          <span className="h-3 w-[1px] bg-slate-800 hidden sm:inline" />
          <div className="flex items-center gap-1 text-[#13B8A6] text-[11px] font-medium tracking-wider uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% Insured Rides
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href="#app" className="flex items-center gap-1 hover:text-white transition-colors text-[11px] font-medium">
            <Smartphone className="h-3.5 w-3.5 text-[#13B8A6]" />
            Download App
            <span className="text-slate-500 hidden md:inline">For Android & iOS</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`px-4 sm:px-8 py-4 flex items-center justify-between transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#06201F]/90 backdrop-blur-md shadow-lg border-b border-slate-800/50 py-3' 
            : 'bg-transparent'
        }`}
      >
        {/* Logo and Tagline */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-[#13B8A6] to-[#0B5D5B] text-white font-display font-extrabold text-xl shadow-md group-hover:scale-105 transition-transform">
            AV
            <div className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#FFC83D] animate-ping" />
            <div className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#FFC83D]" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-display font-bold text-lg leading-tight tracking-wider">AV</span>
            <span className="text-[9px] text-[#13B8A6] uppercase tracking-widest font-semibold">Arrive on schedule</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-slate-300 hover:text-[#13B8A6] font-medium text-sm transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-[#13B8A6] after:transition-all after:duration-200"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button 
            onClick={onLoginClick}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white font-semibold text-sm hover:bg-slate-800/40 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <User className="h-4 w-4 text-[#13B8A6]" />
            Login
          </button>
          <button 
            onClick={onBookClick}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] text-white hover:brightness-110 font-bold text-sm shadow-md transition-all active:scale-95 group"
          >
            Book Now
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onBookClick}
            className="sm:hidden flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] text-white text-xs font-bold shadow-md transition-all active:scale-95"
          >
            Book Now
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Slideout */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: isMobileMenuOpen ? 1 : 0,
          height: isMobileMenuOpen ? 'auto' : 0 
        }}
        transition={{ duration: 0.25 }}
        className="lg:hidden bg-[#06201F]/95 backdrop-blur-lg border-b border-slate-800 overflow-hidden"
      >
        <div className="px-6 py-6 space-y-4">
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-[#13B8A6] font-medium text-base py-1.5 transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4 border-t border-slate-800/60 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onLoginClick();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-slate-800 text-white font-medium text-sm hover:bg-slate-800"
            >
              <User className="h-4 w-4 text-[#13B8A6]" />
              Login / Sign Up
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] text-white font-bold text-sm shadow-md text-center"
            >
              Book Your Ride
            </button>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
