import React from 'react';
import { motion } from 'motion/react';
import { Check, ShieldCheck, MapPin, Sparkles, Smartphone, Shield, Download, RefreshCw } from 'lucide-react';

export default function AppSection() {
  const features = [
    "Live Tracking",
    "Ride History",
    "AV Wallet Integration",
    "Rewards & Perks",
    "Favorite Locations",
    "SOS Emergency Button",
    "Real-time Driver ETA"
  ];

  const appBenefits = [
    { title: "Exclusive Discounts", desc: "Save up to 30% with daily coupon codes." },
    { title: "Easy Bookings", desc: "One-click pickup detection, zero hassles." },
    { title: "Live Tracking", desc: "Share live locations with family instantly." },
    { title: "24/7 Support", desc: "Direct phone call connection with safety desk." }
  ];

  return (
    <section id="app" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative gradient sphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-[#13B8A6]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: App details */}
        <div className="lg:col-span-6 space-y-6 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block">Download The AV App</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Get Exclusive Benefits & <br />
            Ride Smarter Every Day
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-lg font-sans">
            Install the AV app on your iOS or Android device to access seamless bookings, instant wallet payments, and our smart ride-matching engine. Enjoy faster arrivals and direct safety protocols.
          </p>

          {/* Checklist Grid */}
          <div className="grid grid-cols-2 gap-3 pb-2">
            {features.map((feat) => (
              <div key={feat} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <div className="h-5 w-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <Check className="h-3 w-3" />
                </div>
                <span>{feat}</span>
              </div>
            ))}
          </div>

          {/* Badges and QR code bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4 border-t border-slate-200">
            {/* Play/App badges */}
            <div className="space-y-2.5">
              <a 
                href="#" 
                className="flex items-center gap-2 px-4 py-2 bg-slate-950 border border-slate-800 hover:border-[#13B8A6]/40 rounded-xl text-white transition-all hover:scale-105"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-7 w-auto" />
              </a>
              <a 
                href="#" 
                className="flex items-center gap-2 px-4 py-2 bg-slate-950 border border-slate-800 hover:border-[#13B8A6]/40 rounded-xl text-white transition-all hover:scale-105"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-7 w-auto" />
              </a>
            </div>

            {/* QR code card */}
            <div className="flex items-center gap-4 p-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="h-16 w-16 bg-slate-950 rounded-xl p-1 flex items-center justify-center border border-slate-100 shrink-0">
                {/* SVG QR code drawing */}
                <svg className="h-full w-full text-[#13B8A6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3 3h4v4H3zM17 3h4v4h-4zM3 17h4v4H3zM14 14h2v2h-2zM18 18h3v3h-3zM10 10h4v4h-4zM14 10h3v1M10 17h1v4" />
                </svg>
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-extrabold">Instant Link</span>
                <span className="block text-xs font-bold text-slate-800">Scan to Download</span>
                <span className="block text-[10px] text-[#13B8A6] mt-0.5">Compatible with iOS & Android</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Phone mockup with AV car */}
        <div className="lg:col-span-6 relative flex items-center justify-center h-[420px] sm:h-[500px]">
          {/* Circular backdrop halo */}
          <div className="absolute h-80 w-80 rounded-full bg-gradient-to-tr from-[#13B8A6] to-[#0B5D5B] opacity-10 pointer-events-none" />

          {/* Phone Mockup Frame */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="relative w-64 h-[440px] bg-slate-900 rounded-[36px] p-3 border-4 border-slate-800 shadow-2xl z-10"
          >
            {/* Screen Inner */}
            <div className="w-full h-full bg-slate-950 rounded-[28px] overflow-hidden relative border border-slate-850 flex flex-col justify-between">
              {/* Top Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-900 rounded-full z-20 flex items-center justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-800" />
              </div>

              {/* Map mockup inside screen */}
              <div className="absolute inset-0 bg-[#06201F] z-0">
                {/* stylized simple roads */}
                <svg className="w-full h-full opacity-40 text-[#13B8A6]" stroke="currentColor" strokeWidth="3" fill="none">
                  <path d="M10 20h220M50 0v400M180 0v400M0 150h240M0 320h240" />
                </svg>

                {/* Pickup and ride marker */}
                <div className="absolute top-[140px] left-[50px] h-3 w-3 rounded-full bg-[#FFC83D] flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-[#FFC83D] animate-ping" />
                </div>
                <div className="absolute top-[180px] left-[110px] h-3 w-3 rounded-full bg-[#13B8A6] flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-[#13B8A6] animate-ping" />
                </div>
                {/* Simulated route line */}
                <svg className="absolute inset-0 h-full w-full text-[#13B8A6] stroke-current" fill="none" strokeWidth="2.5" strokeDasharray="4 4">
                  <path d="M 50 140 L 110 140 L 110 180" />
                </svg>

                {/* Floating Driver matched info popup inside screen */}
                <div className="absolute bottom-12 left-2.5 right-2.5 bg-slate-900 border border-slate-800 rounded-2xl p-2.5 shadow-lg z-10 text-left">
                  <div className="flex items-center gap-2">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" className="h-7 w-7 rounded-full object-cover" />
                    <div className="flex-1 min-w-0">
                      <span className="block text-[9px] text-slate-400 font-semibold leading-none">Your Driver is Arriving</span>
                      <span className="block text-xs font-bold text-white truncate mt-0.5">Rajesh Kumar</span>
                    </div>
                    <span className="text-[10px] font-bold text-[#FFC83D] bg-slate-950 py-0.5 px-1.5 rounded">★ 4.9</span>
                  </div>
                </div>
              </div>

              {/* Top notch stats overlay */}
              <div className="pt-8 px-4 flex justify-between text-white text-[9px] font-bold relative z-10">
                <span>09:41</span>
                <span className="text-[#13B8A6]">AV Connect</span>
              </div>
            </div>
          </motion.div>

          {/* Overlapping Branded AV Sedan (foreground overlay) */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: 'spring', damping: 20 }}
            className="absolute -right-4 bottom-8 z-20 w-[60%] filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.5)]"
          >
            <img 
              src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=500" 
              alt="AV Sedan" 
              className="w-full h-auto rounded-3xl object-cover border-2 border-[#13B8A6]/20"
            />
            <div className="absolute bottom-3 left-3 bg-[#0B5D5B]/90 text-[#FFC83D] text-[8px] font-extrabold uppercase tracking-widest py-0.5 px-2 rounded border border-slate-800">
              Arrive on Schedule
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
