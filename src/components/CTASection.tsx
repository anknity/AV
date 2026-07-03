import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowRight, CheckCircle } from 'lucide-react';

interface CTASectionProps {
  onBookClick: () => void;
}

export default function CTASection({ onBookClick }: CTASectionProps) {
  return (
    <section className="py-16 bg-gradient-to-r from-[#031A19] to-[#0c4e4b] text-white relative overflow-hidden border-t border-slate-800">
      {/* Decorative halos */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#13B8A6]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-[#FFC83D]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Call to action details */}
        <div className="lg:col-span-7 space-y-5 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block">Ready To Commute?</span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
            Ready to Book Your Ride?<br />
            Call Now Or Book Online
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-lg leading-relaxed">
            Get matched with professional local drivers instantly. Book our modern fleet of safe bikes, autos, and cabs right from your phone.
          </p>

          {/* Buttons bar */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {/* Phone button */}
            <a
              href="tel:+911234567890"
              className="flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all font-bold text-xs sm:text-sm tracking-wider"
            >
              <Phone className="h-4.5 w-4.5 text-[#FFC83D]" />
              +91 1234 567 890
            </a>

            {/* Book Now button */}
            <button
              onClick={onBookClick}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#FFC83D] to-[#13B8A6] hover:brightness-110 text-slate-950 font-display font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              Book Your Ride
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Side: Luxury Branded Sedan car */}
        <div className="lg:col-span-5 relative flex justify-center h-[200px] sm:h-[260px]">
          <motion.div
            initial={{ scale: 0.95, opacity: 0, x: 20 }}
            whileInView={{ scale: 1, opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative w-full max-w-[420px]"
          >
            {/* Ambient drop shadow under car */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-5 bg-black/70 rounded-full blur-xl pointer-events-none" />

            <img
              src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=500"
              alt="AV Branded Car"
              className="w-full h-full object-cover rounded-3xl border border-slate-800 shadow-xl"
            />
            
            {/* Floating AV secure badge */}
            <div className="absolute top-4 right-4 bg-emerald-500 text-slate-950 text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md border border-slate-950 shadow-md flex items-center gap-1.5 animate-pulse">
              <CheckCircle className="h-3 w-3 fill-slate-950 text-emerald-500" /> Live Secure
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
