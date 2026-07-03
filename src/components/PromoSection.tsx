import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Shield, Heart } from 'lucide-react';

export default function PromoSection() {
  return (
    <section className="py-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Large Gradient Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-gradient-to-r from-[#031A19] via-[#053230] to-[#0c4e4b] overflow-hidden border border-[#13B8A6]/20 shadow-2xl min-h-[350px] flex items-center"
        >
          {/* Neon/glow backgrounds */}
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-[#13B8A6]/15 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 h-48 w-48 rounded-full bg-[#FFC83D]/5 blur-3xl pointer-events-none" />

          {/* Grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)`,
              backgroundSize: '16px 16px'
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-6 sm:px-12 py-10 relative z-10 w-full">
            {/* Left: Premium White BMW Sedan cutout style mockup */}
            <div className="lg:col-span-6 relative flex justify-center order-2 lg:order-1 h-[200px] sm:h-[260px]">
              <motion.div 
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', damping: 20 }}
                className="relative w-full max-w-[480px] h-full"
              >
                {/* Underglow shadow */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-6 bg-black/60 rounded-full blur-xl filter" />
                
                {/* White luxury BMW sedan */}
                <img 
                  src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600" 
                  alt="Premium BMW" 
                  className="w-full h-full object-cover rounded-2xl border border-slate-800 shadow-xl"
                />

                {/* Styled AV Brand Overlay on side (like logo on door) */}
                <div className="absolute top-4 left-4 bg-white/95 rounded-lg px-2.5 py-1 flex items-center gap-1.5 shadow border border-slate-200">
                  <div className="h-4 w-4 bg-[#0B5D5B] rounded-md flex items-center justify-center font-display font-extrabold text-[10px] text-white">AV</div>
                  <span className="text-[10px] font-bold text-slate-800 tracking-wider">AV SECURE</span>
                </div>
              </motion.div>
            </div>

            {/* Right: Content details */}
            <div className="lg:col-span-6 text-left space-y-5 order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#13B8A6]/15 border border-[#13B8A6]/30 text-[10px] font-bold text-[#13B8A6] uppercase tracking-widest">
                <Sparkles className="h-3 w-3 text-[#FFC83D]" /> Premium Quality
              </span>
              
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight">
                Comfortable Rides <br />
                For Every Journey
              </h2>
              
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-md">
                From local trips to outstation rides, we ensure a smooth and reliable journey every time.
                Our professional fleet is fully air-conditioned and cleaned before every booking.
              </p>

              {/* Mini checklist */}
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-semibold text-slate-200 pt-1">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[#13B8A6]" />
                  <span>Real-time GPS Monitored</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-[#FFC83D]" />
                  <span>Eco-friendly Hybrids</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#13B8A6] to-[#0B5D5B] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-transform active:scale-95 group cursor-pointer"
                >
                  Explore Services
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
