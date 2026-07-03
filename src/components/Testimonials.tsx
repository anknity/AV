import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: "Rohan Sharma",
      role: "Software Consultant",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      rating: 4.9,
      quote: "AV is my go-to app for daily commute. Quick booking, safe rides and polite drivers. The bike taxi is incredibly fast during heavy peak hours, and I always arrive on schedule."
    },
    {
      id: "2",
      name: "Priya Patel",
      role: "Creative Director",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      rating: 4.8,
      quote: "The auto ride is an absolute lifesaver. Extremely clean auto rickshaws, and they accept cashless payments seamlessly. Their customer support resolved my wallet issue in under two minutes!"
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const active = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-20 bg-[#041515] text-white relative overflow-hidden">
      {/* Glow balls */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full bg-[#13B8A6]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-[#FFC83D]/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block mb-2">What Our Riders Say</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
            Trusted By Thousands Of <br /> Happy Riders
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#FFC83D] to-[#13B8A6] mx-auto mt-4 rounded-full" />
        </div>

        {/* Testimonial Split Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          {/* Left: Glassmorphic Review Card */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="glass-panel rounded-3xl p-8 sm:p-10 border border-slate-800/80 shadow-2xl relative"
              >
                {/* Floating quote bubble icon */}
                <div className="absolute -top-5 -left-5 h-12 w-12 rounded-2xl bg-gradient-to-br from-[#13B8A6] to-[#0B5D5B] text-white flex items-center justify-center shadow-lg">
                  <Quote className="h-5 w-5 fill-current" />
                </div>

                <div className="space-y-6">
                  {/* Rating stars */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4.5 w-4.5 ${
                          i < Math.floor(active.rating)
                            ? "text-[#FFC83D] fill-[#FFC83D]"
                            : "text-slate-600"
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-[#FFC83D] ml-1.5">{active.rating}</span>
                  </div>

                  {/* Quote content */}
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic font-sans font-medium">
                    "{active.quote}"
                  </p>

                  {/* Rider name details */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-800/60">
                    <img
                      src={active.avatar}
                      alt={active.name}
                      className="h-12 w-12 rounded-full object-cover border-2 border-[#13B8A6]"
                    />
                    <div>
                      <h4 className="font-display font-bold text-white text-base">{active.name}</h4>
                      <p className="text-[#13B8A6] text-xs font-medium">{active.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide controllers */}
            <div className="flex justify-end gap-3.5 pr-2">
              <button
                onClick={handlePrev}
                className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-[#13B8A6] hover:border-[#13B8A6] flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-[#13B8A6] hover:border-[#13B8A6] flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right: Modern Portrait photo */}
          <div className="lg:col-span-5 relative flex justify-center h-[340px] sm:h-[400px]">
            {/* Outline highlight box */}
            <div className="absolute top-4 left-4 -right-4 -bottom-4 rounded-3xl border-2 border-dashed border-[#13B8A6]/20 pointer-events-none" />
            
            {/* Portrait box */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative w-full h-full rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
                alt="Smiling Rider"
                className="w-full h-full object-cover filter brightness-95"
              />
              {/* Inner ambient details */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-5">
                <div>
                  <span className="text-[10px] uppercase text-[#13B8A6] font-bold tracking-widest block">Featured Commuter</span>
                  <span className="text-white text-sm font-bold tracking-wide mt-1 block">Safe and comfortable travel experience with AV</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
