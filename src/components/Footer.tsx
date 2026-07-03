import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#020e0e] text-slate-400 text-xs py-16 px-4 sm:px-8 border-t border-slate-900 relative">
      {/* Scroll to Top button */}
      <button 
        onClick={handleScrollTop}
        className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-slate-900 border border-slate-800 text-[#13B8A6] hover:text-white hover:border-[#13B8A6] flex items-center justify-center transition-all cursor-pointer shadow-lg"
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-900">
        {/* Col 1: Logo & details */}
        <div className="lg:col-span-4 space-y-5 text-left">
          <a href="#home" className="flex items-center gap-3">
            <div className="relative flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-[#13B8A6] to-[#0B5D5B] text-white font-display font-extrabold text-xl shadow-md">
              AV
            </div>
            <div className="flex flex-col">
              <span className="text-white font-display font-bold text-lg leading-none tracking-wider">AV</span>
              <span className="text-[9px] text-[#13B8A6] uppercase tracking-widest font-semibold mt-1">Arrive on schedule</span>
            </div>
          </a>

          <p className="text-slate-500 leading-relaxed font-sans max-w-sm">
            Your trusted partner for safe, comfortable, and highly reliable rides across the city. Book bikes, autos, and cabs in minutes.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 pt-2">
            {[
              { icon: <Facebook className="h-4.5 w-4.5" />, href: "#" },
              { icon: <Twitter className="h-4.5 w-4.5" />, href: "#" },
              { icon: <Instagram className="h-4.5 w-4.5" />, href: "#" },
              { icon: <Linkedin className="h-4.5 w-4.5" />, href: "#" }
            ].map((social, i) => (
              <a 
                key={i} 
                href={social.href}
                className="h-8 w-8 rounded-lg bg-slate-900 hover:bg-[#13B8A6] border border-slate-800/80 text-slate-400 hover:text-slate-950 flex items-center justify-center transition-all cursor-pointer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="lg:col-span-2 text-left">
          <h4 className="text-white font-display font-bold uppercase tracking-wider text-[11px] mb-4">Quick Links</h4>
          <ul className="space-y-2.5 font-medium">
            <li><a href="#home" className="hover:text-[#13B8A6] transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-[#13B8A6] transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-[#13B8A6] transition-colors">Services</a></li>
            <li><a href="#pricing" className="hover:text-[#13B8A6] transition-colors">Pricing</a></li>
            <li><a href="#footer" className="hover:text-[#13B8A6] transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Col 3: Services */}
        <div className="lg:col-span-2 text-left">
          <h4 className="text-white font-display font-bold uppercase tracking-wider text-[11px] mb-4">Our Services</h4>
          <ul className="space-y-2.5 font-medium">
            <li><a href="#pricing" className="hover:text-[#13B8A6] transition-colors">Bike Rides</a></li>
            <li><a href="#pricing" className="hover:text-[#13B8A6] transition-colors">Auto Rides</a></li>
            <li><a href="#pricing" className="hover:text-[#13B8A6] transition-colors">Cab Rides</a></li>
            <li><a href="#services" className="hover:text-[#13B8A6] transition-colors">Outstation Rides</a></li>
            <li><a href="#services" className="hover:text-[#13B8A6] transition-colors">Hourly Packages</a></li>
          </ul>
        </div>

        {/* Col 4: Support */}
        <div className="lg:col-span-2 text-left">
          <h4 className="text-white font-display font-bold uppercase tracking-wider text-[11px] mb-4">Support</h4>
          <ul className="space-y-2.5 font-medium">
            <li><a href="#app" className="hover:text-[#13B8A6] transition-colors">Help Center</a></li>
            <li><a href="#footer" className="hover:text-[#13B8A6] transition-colors">Terms & Conditions</a></li>
            <li><a href="#footer" className="hover:text-[#13B8A6] transition-colors">Privacy Policy</a></li>
            <li><a href="#footer" className="hover:text-[#13B8A6] transition-colors">Cancellation Policy</a></li>
            <li><a href="#app" className="hover:text-[#13B8A6] transition-colors">FAQs</a></li>
          </ul>
        </div>

        {/* Col 5: Contact details */}
        <div className="lg:col-span-2 text-left space-y-3 font-medium">
          <h4 className="text-white font-display font-bold uppercase tracking-wider text-[11px] mb-4">Contact Us</h4>
          <div className="flex items-start gap-2 leading-relaxed">
            <Phone className="h-4 w-4 text-[#13B8A6] shrink-0 mt-0.5" />
            <a href="tel:+911234567890" className="hover:text-white transition-colors">+91 1234 567 890</a>
          </div>
          <div className="flex items-start gap-2 leading-relaxed">
            <Mail className="h-4 w-4 text-[#13B8A6] shrink-0 mt-0.5" />
            <a href="mailto:info@avrides.com" className="hover:text-white transition-colors truncate">info@avrides.com</a>
          </div>
          <div className="flex items-start gap-2 leading-relaxed text-slate-500">
            <MapPin className="h-4 w-4 text-[#13B8A6] shrink-0 mt-0.5" />
            <span>123, Main St, City, India - 110001</span>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-600 font-medium text-[11px]">
        <span>© 2026 AV Ride Services. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          <span>•</span>
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Shield</a>
        </div>
      </div>
    </footer>
  );
}
