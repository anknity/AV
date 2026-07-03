import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone, ShieldCheck, Mail, Lock, ArrowRight, Check } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'mobile' | 'otp' | 'success'>('mobile');
  const [error, setError] = useState('');

  const handleMobileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.trim().length !== 10 || isNaN(Number(phoneNumber))) {
      setError('Please enter a valid 10-digit mobile number');
    } else {
      setError('');
      setStep('otp');
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '1234') {
      setError('');
      setStep('success');
      setTimeout(() => {
        onClose();
        // reset steps
        setStep('mobile');
        setPhoneNumber('');
        setOtp('');
      }, 2000);
    } else {
      setError("Incorrect OTP code. Enter '1234' for simulation!");
    }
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

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl p-6 sm:p-8"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header logo */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#13B8A6] to-[#0B5D5B] text-white font-display font-extrabold text-xl shadow-lg mb-3">
                AV
              </div>
              <h3 className="font-display font-bold text-lg text-white">Welcome to AV</h3>
              <p className="text-xs text-slate-400 mt-1">Arrive on schedule. Sign in to track rides and earn points.</p>
            </div>

            <AnimatePresence mode="wait">
              {step === 'mobile' && (
                <motion.form
                  key="mobile-form"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  onSubmit={handleMobileSubmit}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mobile Number</label>
                    <div className="relative flex items-center">
                      <span className="absolute left-4 text-xs font-bold text-[#13B8A6] border-r border-slate-850 pr-2.5">+91</span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="98765 43210"
                        value={phoneNumber}
                        onChange={(e) => {
                          setPhoneNumber(e.target.value.replace(/\D/g, ''));
                          if (error) setError('');
                        }}
                        className="w-full bg-slate-950 text-white placeholder-slate-600 rounded-xl py-3.5 pl-16 pr-4 border border-slate-800 focus:border-[#13B8A6] focus:outline-none text-sm transition-colors font-semibold font-mono tracking-wider"
                      />
                    </div>
                    {error && (
                      <span className="text-[11px] text-rose-400 font-semibold flex items-center gap-1 mt-1">
                        ⚠️ {error}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] text-white py-3.5 text-xs font-bold uppercase tracking-wider shadow-md transition-all active:scale-[0.99] cursor-pointer"
                  >
                    Send OTP Verification
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-[10px] text-slate-500 text-center leading-relaxed font-medium">
                    By continuing, you agree to our Terms of Commute and Privacy Shield protocols.
                  </p>
                </motion.form>
              )}

              {step === 'otp' && (
                <motion.form
                  key="otp-form"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  onSubmit={handleOtpSubmit}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enter 4-Digit OTP</label>
                    <input
                      type="text"
                      maxLength={4}
                      placeholder="• • • •"
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value.replace(/\D/g, ''));
                        if (error) setError('');
                      }}
                      className="w-full bg-slate-950 text-white text-center placeholder-slate-700 rounded-xl py-3.5 border border-slate-800 focus:border-[#13B8A6] focus:outline-none text-lg font-bold font-mono tracking-[1em] pl-4"
                    />
                    <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400 mt-1.5">
                      <span>Verification code sent</span>
                      <span className="text-[#13B8A6] cursor-pointer hover:underline">Resend OTP</span>
                    </div>
                    {error && (
                      <span className="text-[11px] text-rose-400 font-semibold flex items-center gap-1 mt-1">
                        ⚠️ {error}
                      </span>
                    )}
                    <span className="block text-[10px] text-[#FFC83D] text-center font-semibold bg-[#FFC83D]/10 rounded-lg p-2 mt-2 border border-[#FFC83D]/20">
                      💡 Tip: Enter code <strong>1234</strong> to simulate login!
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0B5D5B] to-[#13B8A6] text-white py-3.5 text-xs font-bold uppercase tracking-wider shadow-md transition-all active:scale-[0.99] cursor-pointer"
                  >
                    Verify & Sign In
                  </button>
                </motion.form>
              )}

              {step === 'success' && (
                <motion.div
                  key="success-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4 py-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <Check className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Successfully Logged In</h4>
                    <p className="text-xs text-slate-400 mt-1">Setting up your profile...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
