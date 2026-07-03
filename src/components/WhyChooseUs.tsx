import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, PiggyBank, Users, Headset, MapPin, CreditCard, LifeBuoy, Zap } from 'lucide-react';

export default function WhyChooseUs() {
  const primaryFeatures = [
    {
      icon: <ShieldAlert className="h-6 w-6 text-emerald-500" />,
      title: "Safety First",
      desc: "Your safety is our top priority always. Comprehensive GPS tracking and SOS emergency support on every ride."
    },
    {
      icon: <PiggyBank className="h-6 w-6 text-[#13B8A6]" />,
      title: "Affordable Price",
      desc: "Get the best prices in your budget. Flat rates, transparent fares, and zero hidden surcharges."
    },
    {
      icon: <Users className="h-6 w-6 text-blue-500" />,
      title: "Professional Drivers",
      desc: "Verified, experienced, and highly rated professional partners trained for safe and courteous driving."
    },
    {
      icon: <Headset className="h-6 w-6 text-[#FFC83D]" />,
      title: "24/7 Support",
      desc: "We are here for you anytime, anywhere. Instant resolution of issues via chat, phone, and in-app tools."
    }
  ];

  const subFeatures = [
    { icon: <Zap className="h-4 w-4 text-[#13B8A6]" />, label: "Fast Pickups" },
    { icon: <MapPin className="h-4 w-4 text-[#FFC83D]" />, label: "Live Tracking" },
    { icon: <CreditCard className="h-4 w-4 text-[#0B5D5B]" />, label: "Cashless Payments" },
    { icon: <LifeBuoy className="h-4 w-4 text-emerald-500" />, label: "Emergency Support" }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-slate-100/50 -mr-40 -mt-20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-[#13B8A6] block mb-2">Why Choose Us</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
          We Provide The Best <br className="sm:hidden" /> Ride Services
        </h2>
        {/* Stylized downward chevron arrow bracket */}
        <div className="flex justify-center mt-3 mb-12">
          <div className="flex flex-col items-center">
            <div className="h-4 w-[2px] bg-[#13B8A6]" />
            <div className="w-3 h-3 border-r-2 border-b-2 border-[#13B8A6] rotate-45 -mt-1.5" />
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {primaryFeatures.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center flex flex-col items-center group transition-all"
            >
              {/* Icon Bubble */}
              <div className="h-14 w-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-5 border border-slate-100 group-hover:bg-[#0B5D5B]/5 transition-colors">
                {item.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-slate-800 mb-2.5">
                {item.title}
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-sans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Sub features pill bar */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
          {subFeatures.map((feat) => (
            <div 
              key={feat.label}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200/60 shadow-[0_2px_4px_rgba(0,0,0,0.02)] text-xs font-semibold text-slate-700"
            >
              {feat.icon}
              <span>{feat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
