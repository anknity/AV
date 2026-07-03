import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Smartphone, Shield, Sparkles, MapPin, Download } from 'lucide-react';
import BookingCard from './BookingCard';
import { BookingState } from '../types';

interface HeroProps {
  onSearch: (data: BookingState) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 bg-[#041515] overflow-hidden flex flex-col justify-center">
      {/* City Skyline & Decorative background gradient grids */}
      <div 
        className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1200')`
        }}
      />
      {/* Teal/dark glow circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#13B8A6]/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-[#0B5D5B]/20 blur-[100px] pointer-events-none" />
      <div className="absolute top-20 right-0 w-[300px] h-[300px] rounded-full bg-[#FFC83D]/5 blur-[80px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(19, 184, 166, 0.15) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Heading & badges */}
        <div className="lg:col-span-6 text-left space-y-6">
          {/* Tagline pill */}
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13B8A6]/10 border border-[#13B8A6]/20 text-xs font-semibold text-[#13B8A6]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFC83D] animate-pulse" />
            Safe. Fast. Reliable Commute
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Your Everyday <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#13B8A6] via-[#FFC83D] to-[#13B8A6] bg-300% animate-gradient-flow">
              Ride Partner
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 text-sm sm:text-base max-w-lg leading-relaxed font-sans"
          >
            Book bikes, autos and cabs in minutes and reach your destination safely and comfortably.
            Fast pickup, affordable fares and safe rides every single day.
          </motion.p>

          {/* Badges */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            {/* Google play */}
            <a 
              href="#app" 
              className="flex items-center gap-2 px-4 py-2 bg-slate-950 border border-slate-800 hover:border-[#13B8A6]/50 rounded-xl text-white transition-all hover:scale-105"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-7 w-auto" />
            </a>

            {/* App store */}
            <a 
              href="#app" 
              className="flex items-center gap-2 px-4 py-2 bg-slate-950 border border-slate-800 hover:border-[#13B8A6]/50 rounded-xl text-white transition-all hover:scale-105"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-7 w-auto" />
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-6 pt-3 text-xs text-slate-400"
          >
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#13B8A6]" />
              <span>Verified Drivers</span>
            </div>
            <div className="h-4 w-[1px] bg-slate-800" />
            <div className="flex items-center gap-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#FFC83D]" />
              <span>Flat pricing model</span>
            </div>
          </motion.div>
        </div>

        {/* Right: Cinematic Illustration Composite */}
        <div className="lg:col-span-6 relative flex items-center justify-center h-[350px] sm:h-[450px]">
          {/* Skyline background silhouette outline inside section */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent bottom-0 h-1/3 z-10 pointer-events-none" />

          {/* Main overlapping layout */}
          <div className="relative w-full h-full flex items-center justify-center">
            {/* 1. Large Glowing Pin (Center Top) */}
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: [0, -10, 0], opacity: 1 }}
              transition={{ 
                y: { repeat: Infinity, duration: 3, ease: "easeInOut" },
                opacity: { duration: 0.6 }
              }}
              className="absolute top-10 z-20 flex flex-col items-center cursor-pointer"
            >
              <div className="relative flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-[#FFC83D] to-[#13B8A6] p-1 shadow-[0_0_25px_rgba(19,184,166,0.5)]">
                <div className="h-full w-full bg-slate-900 rounded-full flex items-center justify-center font-display font-extrabold text-[#13B8A6] text-xl">
                  AV
                </div>
                {/* Glowing ring */}
                <div className="absolute inset-0 rounded-full border border-[#13B8A6] animate-ping opacity-75" />
              </div>
              <div className="w-1.5 h-6 bg-gradient-to-b from-[#13B8A6] to-transparent" />
            </motion.div>

            {/* 2. Premium Sedan Car (Center, foreground) */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 20, delay: 0.2 }}
              className="absolute bottom-12 z-10 w-[70%] sm:w-[55%] filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.7)]"
            >
              <img 
                src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=600" 
                alt="Premium Cab" 
                className="w-full h-auto rounded-3xl object-cover border-2 border-[#13B8A6]/30 aspect-16/10"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-3">
                <span className="text-[10px] font-bold tracking-widest text-[#13B8A6] uppercase bg-slate-900/90 py-1 px-2.5 rounded-md border border-slate-800">
                  ⚡ AV PREMIUM
                </span>
              </div>
            </motion.div>

            {/* 3. Motorcycle Rider (Left background, angled) */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring', damping: 18, delay: 0.3 }}
              className="absolute left-0 bottom-24 z-0 w-[42%] sm:w-[35%] filter drop-shadow-[0_15px_20px_rgba(0,0,0,0.6)]"
            >
              <img 
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=400" 
                alt="Bike Taxi" 
                className="w-full h-auto rounded-2xl object-cover border border-[#13B8A6]/20 aspect-square"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-2.5">
                <span className="text-[9px] font-bold tracking-widest text-white uppercase bg-[#0B5D5B]/90 py-0.5 px-2 rounded">
                  🏍️ BIKE TAXI
                </span>
              </div>
            </motion.div>

            {/* 4. Green-Yellow Auto Rickshaw (Right background, angled) */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring', damping: 18, delay: 0.4 }}
              className="absolute right-0 bottom-20 z-0 w-[42%] sm:w-[35%] filter drop-shadow-[0_15px_20px_rgba(0,0,0,0.6)]"
            >
              {/* Using a high fidelity vector-style auto rickshaw container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 aspect-square bg-[#0c2e2c]">
                <img 
                  src="https://images.unsplash.com/photo-1566008889998-f868a8f55b11?auto=format&fit=crop&q=80&w=400" 
                  alt="Auto Rickshaw" 
                  className="w-full h-full object-cover filter brightness-90 saturate-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-2.5">
                  <span className="text-[9px] font-bold tracking-widest text-[#FFC83D] uppercase bg-slate-900/95 py-0.5 px-2 rounded">
                    🛺 AV AUTO
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Booking Card (Centered and overlapping section divider) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full mt-10 relative z-20">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 22, delay: 0.5 }}
        >
          <BookingCard onSearch={onSearch} />
        </motion.div>
      </div>
    </section>
  );
}
