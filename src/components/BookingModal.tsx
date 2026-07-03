import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Compass, Check, AlertCircle, Phone, Star, Shield, RefreshCw } from 'lucide-react';
import { BookingState, VehicleType } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: BookingState;
}

export default function BookingModal({ isOpen, onClose, bookingData }: BookingModalProps) {
  const [step, setStep] = useState<'finding' | 'matched' | 'ongoing' | 'completed'>('finding');
  const [driver, setDriver] = useState<{
    name: string;
    phone: string;
    rating: number;
    trips: string;
    vehicleNo: string;
    vehicleModel: string;
    avatar: string;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [eta, setEta] = useState(5);
  const [progress, setProgress] = useState(0);

  // Driver details list to choose from randomly
  const mockDrivers = [
    {
      name: "Rajesh Kumar",
      phone: "+91 98765 43210",
      rating: 4.9,
      trips: "12,000+ trips",
      vehicleNo: "DL 3C AM 4589",
      vehicleModel: bookingData.vehicleType === 'bike' ? "Royal Enfield Classic 350" : bookingData.vehicleType === 'auto' ? "Bajaj RE Maxima" : "Maruti Suzuki Dzire EV",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Amit Sharma",
      phone: "+91 87654 32109",
      rating: 4.8,
      trips: "8,500+ trips",
      vehicleNo: "MH 12 QP 7731",
      vehicleModel: bookingData.vehicleType === 'bike' ? "Honda SP 125" : bookingData.vehicleType === 'auto' ? "Piaggio Ape E-City" : "Hyundai Xcent Prime",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
    }
  ];

  // Map drawing and route animation
  useEffect(() => {
    if (!isOpen || step === 'completed') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let localProgress = 0;

    const drawMap = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw map background (dark theme grid)
      ctx.fillStyle = '#06201F';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.strokeStyle = 'rgba(19, 184, 166, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw stylized buildings (darker rectangles)
      ctx.fillStyle = 'rgba(11, 93, 91, 0.2)';
      const buildings = [
        { x: 30, y: 30, w: 80, h: 60 },
        { x: 150, y: 30, w: 100, h: 80 },
        { x: 290, y: 40, w: 70, h: 100 },
        { x: 30, y: 150, w: 90, h: 110 },
        { x: 150, y: 180, w: 120, h: 90 },
        { x: 300, y: 200, w: 70, h: 70 },
      ];
      buildings.forEach(b => {
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = 'rgba(19, 184, 166, 0.15)';
        ctx.strokeRect(b.x, b.y, b.w, b.h);
      });

      // Define pickup and destination coordinates
      const startX = 80;
      const startY = 130;
      const endX = 320;
      const endY = 160;

      // Draw standard roads (thick gray/teal paths)
      ctx.strokeStyle = '#0B4F4D';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Path coordinates (with some turns for realism)
      const pathPoints = [
        { x: startX, y: startY },
        { x: 140, y: 130 },
        { x: 140, y: 240 },
        { x: 280, y: 240 },
        { x: 280, y: 160 },
        { x: endX, y: 160 },
      ];

      ctx.beginPath();
      ctx.moveTo(pathPoints[0].x, pathPoints[0].y);
      for (let i = 1; i < pathPoints.length; i++) {
        ctx.lineTo(pathPoints[i].x, pathPoints[i].y);
      }
      ctx.stroke();

      // Inner road dash
      ctx.strokeStyle = 'rgba(255, 200, 61, 0.3)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(pathPoints[0].x, pathPoints[0].y);
      for (let i = 1; i < pathPoints.length; i++) {
        ctx.lineTo(pathPoints[i].x, pathPoints[i].y);
      }
      ctx.stroke();
      ctx.setLineDash([]); // Reset line dash

      // Calculate position along the path
      let currentX = startX;
      let currentY = startY;

      if (step === 'finding') {
        // Draw radar scan around pickup
        ctx.fillStyle = 'rgba(19, 184, 166, 0.08)';
        ctx.beginPath();
        const pulseRadius = (Date.now() / 20) % 80;
        ctx.arc(startX, startY, pulseRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(19, 184, 166, 0.3)';
        ctx.beginPath();
        ctx.arc(startX, startY, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (step === 'ongoing' || step === 'matched') {
        // Find segment
        const numSegments = pathPoints.length - 1;
        const totalProgress = localProgress / 100;
        const segmentProgress = totalProgress * numSegments;
        const currentSegmentIndex = Math.floor(segmentProgress);

        if (currentSegmentIndex < numSegments) {
          const segStart = pathPoints[currentSegmentIndex];
          const segEnd = pathPoints[currentSegmentIndex + 1];
          const segPercent = segmentProgress - currentSegmentIndex;

          currentX = segStart.x + (segEnd.x - segStart.x) * segPercent;
          currentY = segStart.y + (segEnd.y - segStart.y) * segPercent;
        } else {
          currentX = endX;
          currentY = endY;
        }

        // Draw already traveled route in vibrant teal
        ctx.strokeStyle = '#13B8A6';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(pathPoints[0].x, pathPoints[0].y);
        for (let i = 1; i <= Math.min(currentSegmentIndex, numSegments); i++) {
          ctx.lineTo(pathPoints[i].x, pathPoints[i].y);
        }
        ctx.lineTo(currentX, currentY);
        ctx.stroke();
      }

      // Draw Pickup Pin (Yellow)
      ctx.fillStyle = '#FFC83D';
      ctx.beginPath();
      ctx.arc(startX, startY - 10, 6, 0, Math.PI * 2);
      ctx.fill();
      // pin marker
      ctx.beginPath();
      ctx.moveTo(startX - 6, startY - 10);
      ctx.lineTo(startX, startY);
      ctx.lineTo(startX + 6, startY - 10);
      ctx.fill();
      // Center dot
      ctx.fillStyle = '#06201F';
      ctx.beginPath();
      ctx.arc(startX, startY - 10, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw Destination Pin (Teal)
      ctx.fillStyle = '#13B8A6';
      ctx.beginPath();
      ctx.arc(endX, endY - 10, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(endX - 6, endY - 10);
      ctx.lineTo(endX, endY);
      ctx.lineTo(endX + 6, endY - 10);
      ctx.fill();
      // Center dot
      ctx.fillStyle = '#06201F';
      ctx.beginPath();
      ctx.arc(endX, endY - 10, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw active vehicle / moving dot
      if (step === 'ongoing' || step === 'matched') {
        ctx.fillStyle = '#FFC83D';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(currentX, currentY, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inner core flashing
        ctx.fillStyle = '#06201F';
        ctx.beginPath();
        ctx.arc(currentX, currentY, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = () => {
      if (step === 'ongoing') {
        localProgress += 0.3; // speed of moving
        setProgress(Math.min(Math.round(localProgress), 100));
        if (localProgress >= 100) {
          setStep('completed');
          return;
        }
      }
      drawMap();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isOpen, step]);

  // Simulation lifecycle
  useEffect(() => {
    if (!isOpen) {
      setStep('finding');
      setDriver(null);
      setProgress(0);
      setEta(5);
      return;
    }

    // Step 1: Finding driver...
    const findDriverTimer = setTimeout(() => {
      // Pick random driver
      const selected = mockDrivers[Math.floor(Math.random() * mockDrivers.length)];
      setDriver(selected);
      setStep('matched');

      // Step 2: Matched! Wait 3s then start journey
      const startJourneyTimer = setTimeout(() => {
        setStep('ongoing');
      }, 3000);

      return () => clearTimeout(startJourneyTimer);
    }, 4000);

    return () => {
      clearTimeout(findDriverTimer);
    };
  }, [isOpen]);

  // Real-time ETA reduction
  useEffect(() => {
    if (step === 'ongoing') {
      const etaInterval = setInterval(() => {
        setEta((prev) => (prev > 1 ? prev - 1 : 1));
      }, 4000);
      return () => clearInterval(etaInterval);
    }
  }, [step]);

  const handleReset = () => {
    setStep('finding');
    setProgress(0);
    setDriver(null);
    setEta(5);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#13B8A6] animate-pulse" />
                <h3 className="font-display font-semibold text-lg text-white">AV Ride Assistant</h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Map Canvas */}
            <div className="relative h-64 bg-slate-950">
              <canvas
                ref={canvasRef}
                width={512}
                height={256}
                className="h-full w-full object-cover"
              />
              
              {/* Floating state badge */}
              <div className="absolute top-4 left-4 rounded-full bg-slate-900/90 px-3 py-1 text-xs font-medium text-[#13B8A6] border border-slate-800 flex items-center gap-1.5 backdrop-blur-sm">
                {step === 'finding' && (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    Finding local drivers...
                  </>
                )}
                {step === 'matched' && (
                  <>
                    <span className="h-2 w-2 rounded-full bg-[#FFC83D] animate-ping" />
                    Driver matched! Arriving shortly
                  </>
                )}
                {step === 'ongoing' && (
                  <>
                    <Compass className="h-3.5 w-3.5 animate-pulse text-[#13B8A6]" />
                    Ride in progress — ETA {eta} min
                  </>
                )}
                {step === 'completed' && (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Arrived at destination
                  </>
                )}
              </div>
            </div>

            {/* Ride Details / Live Status */}
            <div className="p-6">
              <div className="mb-5 rounded-xl bg-slate-950 p-4 border border-slate-800/60">
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex flex-col items-center gap-1">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#FFC83D]" />
                    <div className="h-6 w-0.5 border-l border-dashed border-slate-700" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[#13B8A6]" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-400 text-xs">Pickup</span>
                      <span className="font-medium text-white truncate max-w-[200px] text-right">
                        {bookingData.pickup || "Current Location"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 text-xs">Dropoff</span>
                      <span className="font-medium text-white truncate max-w-[200px] text-right">
                        {bookingData.destination || "Destination St."}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step dependent rendering */}
              <AnimatePresence mode="wait">
                {step === 'finding' && (
                  <motion.div
                    key="finding-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4 text-center py-4"
                  >
                    <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#13B8A6]/10">
                      <RefreshCw className="h-8 w-8 text-[#13B8A6] animate-spin" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white text-base">Contacting Drivers Nearby</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        Searching for available {bookingData.vehicleType}s with high ratings
                      </p>
                    </div>
                  </motion.div>
                )}

                {step === 'matched' && driver && (
                  <motion.div
                    key="matched-view"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4 py-2"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={driver.avatar}
                        alt={driver.name}
                        className="h-14 w-14 rounded-full object-cover border border-[#13B8A6]"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-white text-base">{driver.name}</h4>
                          <div className="flex items-center gap-1 text-[#FFC83D] text-xs font-semibold">
                            <Star className="h-3.5 w-3.5 fill-[#FFC83D]" />
                            {driver.rating}
                          </div>
                        </div>
                        <p className="text-xs text-[#13B8A6] font-medium">{driver.vehicleModel}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{driver.trips}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-center">
                        <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Vehicle Plate</span>
                        <span className="block text-sm font-bold text-[#FFC83D] mt-1 font-mono tracking-wider">
                          {driver.vehicleNo}
                        </span>
                      </div>
                      <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-center">
                        <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Security Badge</span>
                        <span className="block text-xs font-semibold text-emerald-400 mt-1 flex items-center justify-center gap-1">
                          <Shield className="h-3.5 w-3.5" /> Checked
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <a
                        href={`tel:${driver.phone}`}
                        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white py-2.5 text-xs font-medium transition-colors border border-slate-700"
                      >
                        <Phone className="h-4 w-4" /> Call Driver
                      </a>
                      <button className="flex-1 rounded-xl bg-[#0B5D5B] hover:bg-[#13B8A6] text-white py-2.5 text-xs font-semibold transition-colors">
                        Ready to Start
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 'ongoing' && driver && (
                  <motion.div
                    key="ongoing-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 py-2"
                  >
                    <div>
                      <div className="flex justify-between items-center text-xs text-slate-400 mb-1.5">
                        <span>Journey Progress</span>
                        <span className="text-[#13B8A6] font-semibold">{progress}% completed</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6]"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3.5 border border-slate-800">
                      <div className="flex items-center gap-3">
                        <img
                          src={driver.avatar}
                          alt={driver.name}
                          className="h-10 w-10 rounded-full object-cover border border-[#13B8A6]/60"
                        />
                        <div>
                          <p className="text-xs font-semibold text-white">{driver.name}</p>
                          <p className="text-[10px] text-[#13B8A6]">{driver.vehicleModel}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] text-slate-500 font-medium">Estimated Fare</span>
                        <span className="text-sm font-bold text-[#FFC83D]">
                          {bookingData.vehicleType === 'bike' ? '₹75' : bookingData.vehicleType === 'auto' ? '₹110' : '₹180'}
                        </span>
                      </div>
                    </div>

                    <div className="text-center py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-lg flex items-center justify-center gap-2 text-xs text-emerald-400 font-medium">
                      <Shield className="h-4 w-4 animate-pulse" /> Live trip tracking monitored by AV Safety Team
                    </div>
                  </motion.div>
                )}

                {step === 'completed' && (
                  <motion.div
                    key="completed-view"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 text-center py-4"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <Check className="h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-white text-lg">Thank you for riding with AV!</h4>
                      <p className="text-slate-400 text-xs mt-1.5">
                        Your transaction was processed successfully. Arrived safe and on schedule.
                      </p>
                    </div>

                    <div className="mx-auto max-w-[280px] p-4 bg-slate-950 rounded-xl border border-slate-800 text-left">
                      <div className="flex justify-between text-xs py-1">
                        <span className="text-slate-400">Total Distance</span>
                        <span className="text-white font-semibold">5.8 km</span>
                      </div>
                      <div className="flex justify-between text-xs py-1">
                        <span className="text-slate-400">Travel Time</span>
                        <span className="text-white font-semibold">14 mins</span>
                      </div>
                      <div className="flex justify-between text-xs py-1">
                        <span className="text-slate-400">Payment Mode</span>
                        <span className="text-white font-semibold">AV Wallet</span>
                      </div>
                      <div className="flex justify-between text-xs py-1 border-t border-slate-800 mt-2 pt-2">
                        <span className="text-slate-300 font-medium">Total Paid</span>
                        <span className="text-[#FFC83D] font-bold">
                          {bookingData.vehicleType === 'bike' ? '₹75' : bookingData.vehicleType === 'auto' ? '₹110' : '₹180'}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2.5 pt-2">
                      <button
                        onClick={handleReset}
                        className="flex-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold py-2.5 transition-colors"
                      >
                        Book Another Ride
                      </button>
                      <button
                        onClick={onClose}
                        className="flex-1 rounded-xl bg-[#0B5D5B] hover:bg-[#13B8A6] text-white text-xs font-semibold py-2.5 transition-colors"
                      >
                        Done
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
