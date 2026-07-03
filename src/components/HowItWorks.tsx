import React from 'react';
import { motion } from 'motion/react';
import { MapPin, CheckCircle2, Navigation, Compass, Star, Users, Briefcase, Globe } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      id: "01",
      title: "Choose Location",
      desc: "Enter your pick-up and drop location in the booking finder.",
      icon: <MapPin className="h-6 w-6 text-[#FFC83D]" />
    },
    {
      id: "02",
      title: "Select Vehicle",
      desc: "Choose your preferred vehicle style: Bike, Auto, or Cab.",
      icon: <Navigation className="h-6 w-6 text-[#13B8A6]" />
    },
    {
      id: "03",
      title: "Confirm Booking",
      desc: "Review fare details, apply promo codes, and click confirm.",
      icon: <CheckCircle2 className="h-6 w-6 text-emerald-400" />
    },
    {
      id: "04",
      title: "Enjoy Your Ride",
      desc: "Sit back, track your driver's arrival live, and commute safely.",
      icon: <Compass className="h-6 w-6 text-blue-400" />
    }
  ];

  const stats = [
    { value: "15M+", label: "Completed Trips", icon: <Navigation className="h-5 w-5 text-[#13B8A6]" /> },
    { value: "500K+", label: "Drivers Network", icon: <Users className="h-5 w-5 text-[#FFC83D]" /> },
    { value: "120+", label: "Cities Active", icon: <Globe className="h-5 w-5 text-[#0B5D5B]" /> },
    { value: "4.9★", label: "App Rating", icon: <Star className="h-5 w-5 text-amber-500" /> }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#0B5D5B]/20 -mr-40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#13B8A6]/5 blur-3xl pointer-events-none" />

      {/* 1. Statistics Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-24 border-b border-slate-800/60 pb-16">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block mb-2">Our Footprint</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Our Journey In Numbers</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-950/40 rounded-2xl p-6 border border-slate-850 flex flex-col items-center text-center shadow-md relative group hover:border-[#13B8A6]/45 transition-colors"
            >
              {/* Floating icon */}
              <div className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                {stat.icon}
              </div>
              <span className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">{stat.value}</span>
              <span className="text-slate-400 text-xs mt-1.5 font-medium">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2. How It Works Steps */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block mb-2">How It Works</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Book Your Ride In 4 Easy Steps
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#FFC83D] to-[#13B8A6] mx-auto mt-4 rounded-full" />
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector dashed line (hidden on mobile, visible on desktop) */}
          <div className="hidden lg:block absolute top-[44px] left-[12.5%] right-[12.5%] h-[2px] border-t-2 border-dashed border-slate-800 pointer-events-none" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="flex flex-col items-center text-center relative z-10 group"
            >
              {/* Icon Bubble */}
              <div className="h-16 w-16 rounded-full bg-slate-950 border-2 border-slate-800 group-hover:border-[#13B8A6] flex items-center justify-center mb-6 relative transition-colors shadow-lg shadow-black/40">
                {step.icon}
                {/* ID Tag */}
                <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-[#13B8A6] text-white text-[9px] font-bold flex items-center justify-center shadow">
                  {step.id}
                </div>
              </div>

              <h3 className="font-display font-bold text-lg text-white mb-2.5">
                {step.title}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-[240px] font-sans">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
