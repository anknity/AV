import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2, Navigation } from 'lucide-react';
import { VehicleType } from '../types';

interface PopularServicesProps {
  onSelectVehicle: (type: VehicleType) => void;
}

export default function PopularServices({ onSelectVehicle }: PopularServicesProps) {
  const services = [
    {
      id: 'bike' as VehicleType,
      title: "Bike Ride",
      desc: "Quick & affordable for solo riders. Skip the city traffic with ease.",
      price: "₹15/km",
      badge: "Fastest",
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=400",
      color: "border-[#FFC83D]/30 shadow-[#FFC83D]/5",
      badgeColor: "bg-[#FFC83D] text-slate-900"
    },
    {
      id: 'auto' as VehicleType,
      title: "Auto Ride",
      desc: "Comfortable & budget friendly rides. Ideal for daily local commute.",
      price: "₹25/km",
      badge: "Popular",
      image: "https://images.unsplash.com/photo-1566008889998-f868a8f55b11?auto=format&fit=crop&q=80&w=400",
      color: "border-[#13B8A6]/30 shadow-[#13B8A6]/5",
      badgeColor: "bg-[#13B8A6] text-white"
    },
    {
      id: 'cab' as VehicleType,
      title: "Car Ride",
      desc: "Safe & comfortable for every journey. AC sedans with top-rated drivers.",
      price: "₹12/km",
      badge: "Comfort",
      image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=400",
      color: "border-[#0B5D5B]/30 shadow-[#0B5D5B]/5",
      badgeColor: "bg-[#0B5D5B] text-white"
    }
  ];

  return (
    <section id="popular-services" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#13B8A6]/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block mb-2">Popular Services</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Choose Your Ride
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] mx-auto mt-4 rounded-full" />
        </div>

        {/* 3 cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className={`bg-slate-50/50 rounded-2xl overflow-hidden border border-slate-100 shadow-lg flex flex-col justify-between group transition-all duration-300 ${svc.color}`}
            >
              {/* Image and Badge */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Visual shadow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                
                {/* Floating badge */}
                <div className={`absolute top-4 right-4 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm ${svc.badgeColor}`}>
                  {svc.badge}
                </div>

                {/* Starting price tag */}
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[10px] uppercase text-slate-300 block font-semibold tracking-wider">From</span>
                  <span className="font-display font-bold text-xl text-[#FFC83D]">{svc.price}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-800 mb-2 flex items-center gap-2">
                    {svc.title}
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#13B8A6]" />
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-5 font-sans">
                    {svc.desc}
                  </p>
                </div>

                <button
                  onClick={() => onSelectVehicle(svc.id)}
                  className="w-full py-3 rounded-xl border border-slate-200 hover:border-[#13B8A6] bg-white hover:bg-[#0B5D5B]/5 text-[#0B5D5B] hover:text-[#13B8A6] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  Book {svc.title.split(' ')[0]} Now
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
