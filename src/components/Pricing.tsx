import React from 'react';
import { motion } from 'motion/react';
import { Check, Info, Shield, HelpCircle } from 'lucide-react';
import { VehicleType, PricingPlan } from '../types';

interface PricingProps {
  onBookClick: (type: VehicleType) => void;
}

export default function Pricing({ onBookClick }: PricingProps) {
  const plans: PricingPlan[] = [
    {
      id: 'bike',
      name: "Bike Rides",
      subtitle: "Best for quick solo rides",
      baseFare: "₹15.00",
      perKm: "₹7.00",
      perMin: "₹1.50",
      minFare: "₹25.00",
      bestFor: "Solo travelers, avoiding heavy traffic congestion",
      color: "border-[#FFC83D]/20 shadow-[#FFC83D]/5"
    },
    {
      id: 'auto',
      name: "Auto Rides",
      subtitle: "Best for short distances",
      baseFare: "₹25.00",
      perKm: "₹10.00",
      perMin: "₹2.00",
      minFare: "₹40.00",
      bestFor: "Short family groups, pocket-friendly everyday travel",
      color: "border-[#13B8A6]/20 shadow-[#13B8A6]/5"
    },
    {
      id: 'cab',
      name: "Cab Rides",
      subtitle: "Best for comfortable journeys",
      baseFare: "₹50.00",
      perKm: "₹15.00",
      perMin: "₹3.00",
      minFare: "₹80.00",
      bestFor: "Longer trips, business travel, luggage convenience",
      color: "border-[#0B5D5B]/20 shadow-[#0B5D5B]/5"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white relative overflow-hidden">
      {/* Glow shapes */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-slate-100/60 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block mb-2">Check Our Pricing</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Simple & Transparent Pricing
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-3">
            No surge rates, no hidden fees. Pay exactly what you see on the screen before booking.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] mx-auto mt-4 rounded-full" />
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className={`rounded-3xl bg-slate-50 border p-6 sm:p-8 flex flex-col justify-between shadow-lg transition-all relative ${plan.color}`}
            >
              {plan.id === 'auto' && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-[#13B8A6] text-white text-[10px] font-extrabold uppercase tracking-widest py-1 px-3.5 rounded-full shadow-md">
                  Most Popular
                </div>
              )}

              {/* Title & icon section */}
              <div>
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-2xl shadow-sm">
                    {plan.id === 'bike' ? '🏍️' : plan.id === 'auto' ? '🛺' : '🚗'}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-800 leading-tight">{plan.name}</h3>
                    <p className="text-xs text-[#13B8A6] font-medium">{plan.subtitle}</p>
                  </div>
                </div>

                {/* Pricing values list */}
                <div className="space-y-4 py-4 border-t border-b border-slate-200/60 mb-6">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-[#13B8A6]" /> Base Fare
                    </span>
                    <span className="font-bold text-slate-800">{plan.baseFare}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-[#13B8A6]" /> Per km rate
                    </span>
                    <span className="font-bold text-slate-800">{plan.perKm}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-[#13B8A6]" /> Waiting (per min)
                    </span>
                    <span className="font-bold text-slate-800">{plan.perMin}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-[#13B8A6]" /> Minimum Fare
                    </span>
                    <span className="font-bold text-slate-800">{plan.minFare}</span>
                  </div>
                </div>

                <div className="flex gap-2 p-3 bg-white rounded-xl border border-slate-100 text-[11px] text-slate-500 leading-relaxed mb-6">
                  <Info className="h-4 w-4 text-[#13B8A6] shrink-0" />
                  <span><strong>Ideal for:</strong> {plan.bestFor}</span>
                </div>
              </div>

              {/* Booking CTA button */}
              <button
                onClick={() => onBookClick(plan.id)}
                className={`w-full py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider shadow-md transition-all active:scale-[0.98] cursor-pointer ${
                  plan.id === 'auto'
                    ? 'bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] hover:brightness-110 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                Book {plan.name.split(' ')[0]} Ride
              </button>
            </motion.div>
          ))}
        </div>

        {/* Note on cancellation/safety */}
        <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2 max-w-md mx-auto">
          <Shield className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>All rides include complementary passenger insurance cover of up to ₹5,00,000 for maximum security.</span>
        </div>
      </div>
    </section>
  );
}
