import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, Clock, Users, Tag, ChevronDown, Check, Bike, Car, Send } from 'lucide-react';
import { BookingState, VehicleType } from '../types';

interface BookingCardProps {
  onSearch: (data: BookingState) => void;
}

const popularLocations = [
  "Indira Gandhi International Airport, T3",
  "Cyber City Metro Station, Gurgaon",
  "Connaught Place, Central Delhi",
  "HSR Layout Sector 3, Bangalore",
  "Manyata Tech Park, Hebbal",
  "Chhatrapati Shivaji Terminal, Mumbai",
  "Bandra Kurla Complex (BKC)",
  "Salt Lake Sector V, Kolkata"
];

export default function BookingCard({ onSearch }: BookingCardProps) {
  const [pickup, setPickup] = useState('');
  const [pickupSuggestions, setPickupSuggestions] = useState<string[]>([]);
  const [destination, setDestination] = useState('');
  const [destSuggestions, setDestSuggestions] = useState<string[]>([]);
  const [vehicleType, setVehicleType] = useState<VehicleType>('cab');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const vehicleCategories: { id: VehicleType; label: string; icon: string; desc: string }[] = [
    { id: 'bike', label: 'Bike', icon: '🏍️', desc: 'Fast & affordable solo rides' },
    { id: 'auto', label: 'Auto', icon: '🛺', desc: 'Reliable short distance' },
    { id: 'cab', label: 'Cab', icon: '🚗', desc: 'Comfortable sedans & SUVs' },
    { id: 'rental', label: 'Rental', icon: '⏱️', desc: 'Hourly packages' },
    { id: 'outstation', label: 'Outstation', icon: '🛣️', desc: 'Intercity travel' },
    { id: 'parcel', label: 'Parcel', icon: '📦', desc: 'Instant package delivery' },
  ];

  const handlePickupChange = (val: string) => {
    setPickup(val);
    if (val.trim().length > 1) {
      setPickupSuggestions(
        popularLocations.filter(loc => loc.toLowerCase().includes(val.toLowerCase()))
      );
    } else {
      setPickupSuggestions([]);
    }
  };

  const handleDestChange = (val: string) => {
    setDestination(val);
    if (val.trim().length > 1) {
      setDestSuggestions(
        popularLocations.filter(loc => loc.toLowerCase().includes(val.toLowerCase()))
      );
    } else {
      setDestSuggestions([]);
    }
  };

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'AVARRIVE') {
      setPromoApplied(true);
    } else {
      alert("Invalid Code. Try 'AVARRIVE' for 20% off your first ride!");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      pickup: pickup || "Connaught Place, Central Delhi",
      destination: destination || "Indira Gandhi International Airport, T3",
      vehicleType,
      date: date || new Date().toISOString().split('T')[0],
      time: time || '12:00',
      passengers,
      promoCode
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl bg-[#031A19]/95 border border-[#13B8A6]/20 p-5 sm:p-7 shadow-2xl relative overflow-visible">
      {/* Glow highlight */}
      <div className="absolute -top-12 -left-12 h-44 w-44 rounded-full bg-[#13B8A6]/10 blur-3xl" />
      <div className="absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-[#FFC83D]/5 blur-3xl" />

      <h3 className="font-display font-semibold text-lg sm:text-xl text-white mb-6 flex items-center gap-2">
        <span className="flex h-2.5 w-2.5 rounded-full bg-[#FFC83D] animate-pulse" />
        Book Your Ride Now
      </h3>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Ride Type Tabs */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 bg-[#021111]/80 p-1.5 rounded-2xl border border-slate-800/80">
          {vehicleCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setVehicleType(cat.id)}
              className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl transition-all relative ${
                vehicleType === cat.id
                  ? 'bg-gradient-to-br from-[#0B5D5B] to-[#13B8A6] text-white shadow-md scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`}
            >
              <span className="text-xl mb-1">{cat.icon}</span>
              <span className="text-[11px] font-bold tracking-wide uppercase">{cat.label}</span>
              {vehicleType === cat.id && (
                <motion.div
                  layoutId="activeTabGlow"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-4 bg-[#FFC83D] rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Pickup and Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pickup */}
          <div className="relative">
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Pickup Location</label>
            <div className="relative flex items-center">
              <MapPin className="absolute left-4 h-5 w-5 text-[#FFC83D]" />
              <input
                type="text"
                placeholder="Enter pickup location..."
                value={pickup}
                onChange={(e) => handlePickupChange(e.target.value)}
                className="w-full bg-[#021111]/90 text-white placeholder-slate-500 rounded-xl py-3.5 pl-12 pr-4 border border-slate-800 focus:border-[#13B8A6]/70 focus:outline-none text-sm transition-colors font-medium"
              />
            </div>
            
            {/* Auto Suggestions */}
            <AnimatePresence>
              {pickupSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute z-10 left-0 right-0 mt-1 bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden"
                >
                  {pickupSuggestions.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        setPickup(loc);
                        setPickupSuggestions([]);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#FFC83D] shrink-0" />
                      <span className="truncate">{loc}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Destination */}
          <div className="relative">
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Drop Location</label>
            <div className="relative flex items-center">
              <MapPin className="absolute left-4 h-5 w-5 text-[#13B8A6]" />
              <input
                type="text"
                placeholder="Enter drop location..."
                value={destination}
                onChange={(e) => handleDestChange(e.target.value)}
                className="w-full bg-[#021111]/90 text-white placeholder-slate-500 rounded-xl py-3.5 pl-12 pr-4 border border-slate-800 focus:border-[#13B8A6]/70 focus:outline-none text-sm transition-colors font-medium"
              />
            </div>

            {/* Auto Suggestions */}
            <AnimatePresence>
              {destSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute z-10 left-0 right-0 mt-1 bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden"
                >
                  {destSuggestions.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        setDestination(loc);
                        setDestSuggestions([]);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#13B8A6] shrink-0" />
                      <span className="truncate">{loc}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Date, Time, Passengers, Promo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Date */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Select Date</label>
            <div className="relative flex items-center">
              <Calendar className="absolute left-3.5 h-4 w-4 text-[#13B8A6]" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#021111]/90 text-white rounded-xl py-2.5 pl-10 pr-3 border border-slate-800 focus:border-[#13B8A6]/70 focus:outline-none text-xs transition-colors font-medium [color-scheme:dark]"
              />
            </div>
          </div>

          {/* Time */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Select Time</label>
            <div className="relative flex items-center">
              <Clock className="absolute left-3.5 h-4 w-4 text-[#13B8A6]" />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-[#021111]/90 text-white rounded-xl py-2.5 pl-10 pr-3 border border-slate-800 focus:border-[#13B8A6]/70 focus:outline-none text-xs transition-colors font-medium [color-scheme:dark]"
              />
            </div>
          </div>

          {/* Passengers */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Passengers</label>
            <div className="relative flex items-center">
              <Users className="absolute left-3.5 h-4 w-4 text-[#13B8A6]" />
              <select
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="w-full bg-[#021111]/90 text-white rounded-xl py-2.5 pl-10 pr-4 border border-slate-800 focus:border-[#13B8A6]/70 focus:outline-none text-xs transition-colors font-medium appearance-none"
              >
                {[1, 2, 3, 4, 6].map(num => (
                  <option key={num} value={num} className="bg-slate-900">{num} Passenger{num > 1 ? 's' : ''}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3.5 h-4 w-4 text-slate-500 pointer-events-none" />
            </div>
          </div>

          {/* Promo Code */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Promo Code</label>
            <div className="relative flex items-center gap-1.5">
              <div className="relative flex-1 flex items-center">
                <Tag className="absolute left-3.5 h-4 w-4 text-[#13B8A6]" />
                <input
                  type="text"
                  placeholder="AVARRIVE"
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.target.value);
                    if (promoApplied) setPromoApplied(false);
                  }}
                  className="w-full bg-[#021111]/90 text-white placeholder-slate-600 rounded-xl py-2.5 pl-10 pr-2 border border-slate-800 focus:border-[#13B8A6]/70 focus:outline-none text-xs transition-colors font-bold tracking-wider uppercase"
                />
                {promoApplied && <Check className="absolute right-3 h-4 w-4 text-emerald-400" />}
              </div>
              <button
                type="button"
                onClick={applyPromo}
                className={`py-2 px-3 rounded-xl font-bold text-[10px] uppercase tracking-wide transition-colors ${
                  promoApplied 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                Apply
              </button>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-3">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#13B8A6] to-[#0B5D5B] text-white hover:brightness-110 font-display font-extrabold text-sm py-4 shadow-lg transition-transform active:scale-[0.99] group cursor-pointer"
          >
            Find My Ride
            <Send className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </form>
    </div>
  );
}
