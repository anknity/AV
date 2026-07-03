import React from 'react';
import { motion } from 'motion/react';
import { Bike, Compass, Navigation, Clock, ShieldCheck, ArrowRight, Package, Users, Milestone } from 'lucide-react';
import { VehicleType } from '../types';

interface ServicesOverviewProps {
  onSelectService: (type: VehicleType) => void;
}

export default function ServicesOverview({ onSelectService }: ServicesOverviewProps) {
  const allServices = [
    {
      id: 'bike' as VehicleType,
      title: "Bike Taxi",
      desc: "Fastest way to weave through city traffic. Beat the rush hours at lowest prices.",
      price: "₹15/km",
      icon: <Bike className="h-6 w-6 text-[#FFC83D]" />,
      bg: "bg-[#FFC83D]/10 hover:bg-[#FFC83D]/15",
      border: "border-[#FFC83D]/20 hover:border-[#FFC83D]/40"
    },
    {
      id: 'auto' as VehicleType,
      title: "Auto Rickshaw",
      desc: "Convenient, pocket-friendly rides with door-to-door comfort for short distances.",
      price: "₹25/km",
      icon: <Navigation className="h-6 w-6 text-[#13B8A6]" />,
      bg: "bg-[#13B8A6]/10 hover:bg-[#13B8A6]/15",
      border: "border-[#13B8A6]/20 hover:border-[#13B8A6]/40"
    },
    {
      id: 'cab' as VehicleType,
      title: "Cab Ride",
      desc: "Travel in premium style and comfort. Air-conditioned sedans for stress-free travel.",
      price: "₹12/km",
      icon: <Users className="h-6 w-6 text-emerald-400" />,
      bg: "bg-emerald-500/10 hover:bg-emerald-500/15",
      border: "border-emerald-500/20 hover:border-emerald-500/40"
    },
    {
      id: 'rental' as VehicleType,
      title: "Rental Package",
      desc: "Keep a ride with you for hours. Best for multi-stop errands or client meetings.",
      price: "₹199/hr",
      icon: <Clock className="h-6 w-6 text-blue-400" />,
      bg: "bg-blue-500/10 hover:bg-blue-500/15",
      border: "border-blue-500/20 hover:border-blue-500/40"
    },
    {
      id: 'outstation' as VehicleType,
      title: "Outstation",
      desc: "Comfortable and safe intercity rides. Best pricing with top quality highway drivers.",
      price: "₹14/km",
      icon: <Milestone className="h-6 w-6 text-indigo-400" />,
      bg: "bg-indigo-500/10 hover:bg-indigo-500/15",
      border: "border-indigo-500/20 hover:border-indigo-500/40"
    },
    {
      id: 'parcel' as VehicleType,
      title: "Parcel Delivery",
      desc: "Instant delivery of packages, documents, or keys across the city with real-time ETA.",
      price: "From ₹40",
      icon: <Package className="h-6 w-6 text-pink-400" />,
      bg: "bg-pink-500/10 hover:bg-pink-500/15",
      border: "border-pink-500/20 hover:border-pink-500/40"
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 relative overflow-hidden border-b border-slate-200/50">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-slate-100/50 -ml-20 -mt-20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block mb-2">Our Offerings</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Premium Mobility Solutions
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-3">
            Explore our comprehensive range of on-demand transportation and delivery services crafted to keep you on schedule.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] mx-auto mt-4 rounded-full" />
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allServices.map((svc, idx) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className={`bg-white rounded-2xl p-6 border transition-all shadow-sm flex flex-col justify-between group ${svc.border}`}
            >
              <div>
                {/* Header Icon + Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center transition-colors ${svc.bg}`}>
                    {svc.icon}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Starting</span>
                    <span className="text-sm font-bold text-[#0B5D5B]">{svc.price}</span>
                  </div>
                </div>

                <h3 className="font-display font-bold text-base text-slate-800 mb-2 group-hover:text-[#13B8A6] transition-colors">
                  {svc.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                  {svc.desc}
                </p>
              </div>

              <button
                onClick={() => onSelectService(svc.id)}
                className="w-full py-3 rounded-xl border border-slate-100 hover:border-[#13B8A6] bg-slate-50/50 hover:bg-[#0B5D5B]/5 text-slate-700 hover:text-[#0B5D5B] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Book Now
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
