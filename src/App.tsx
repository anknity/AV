/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesOverview from './components/ServicesOverview';
import WhyChooseUs from './components/WhyChooseUs';
import PopularServices from './components/PopularServices';
import PromoSection from './components/PromoSection';
import Pricing from './components/Pricing';
import HowItWorks from './components/HowItWorks';
import AppSection from './components/AppSection';
import Testimonials from './components/Testimonials';
import NewsSection from './components/NewsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import LoginModal from './components/LoginModal';
import { BookingState, VehicleType } from './types';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState<BookingState>({
    pickup: '',
    destination: '',
    vehicleType: 'cab',
    date: '',
    time: '',
    passengers: 1,
    promoCode: ''
  });

  const handleSearchRide = (data: BookingState) => {
    setBookingData(data);
    setBookingModalOpen(true);
  };

  const handleDirectSelectService = (type: VehicleType) => {
    // Populate with defaults
    setBookingData({
      pickup: 'Cyber City Metro Station, Gurgaon',
      destination: 'Indira Gandhi International Airport, T3',
      vehicleType: type,
      date: new Date().toISOString().split('T')[0],
      time: '14:30',
      passengers: 1,
      promoCode: ''
    });
    setBookingModalOpen(true);
  };

  const handleBookNowNavbar = () => {
    // Open with default sedan selection
    handleDirectSelectService('cab');
  };

  return (
    <div className="relative min-h-screen font-sans bg-slate-50 overflow-x-hidden selection:bg-[#13B8A6] selection:text-white">
      {/* Navigation menu */}
      <Navbar 
        onBookClick={handleBookNowNavbar} 
        onLoginClick={() => setLoginModalOpen(true)} 
      />

      {/* Hero landing segment with overlapping Booking Card */}
      <Hero onSearch={handleSearchRide} />

      {/* Complete Services grid (Bike, Auto, Cab, Rental, Outstation, Parcel) */}
      <ServicesOverview onSelectService={handleDirectSelectService} />

      {/* Why Choose Us checklist cards */}
      <WhyChooseUs />

      {/* Popular Ride vehicles showcase */}
      <PopularServices onSelectVehicle={handleDirectSelectService} />

      {/* Comfortable rides full-width banner */}
      <PromoSection />

      {/* Pricing detail list table cards */}
      <Pricing onBookClick={handleDirectSelectService} />

      {/* Process list steps section + statistics counters */}
      <HowItWorks />

      {/* Smart application mockup download guidelines */}
      <AppSection />

      {/* Reviews and customer feedback slider layout */}
      <Testimonials />

      {/* Latest News safety rain EV updates */}
      <NewsSection />

      {/* Full block call to action call now or book */}
      <CTASection onBookClick={handleBookNowNavbar} />

      {/* Complete legal site footprint footer */}
      <Footer />

      {/* Live Booking Simulation overlay map assistant */}
      <BookingModal 
        isOpen={bookingModalOpen} 
        onClose={() => setBookingModalOpen(false)} 
        bookingData={bookingData} 
      />

      {/* OTP Log in validation dialog popup */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
      />
    </div>
  );
}
