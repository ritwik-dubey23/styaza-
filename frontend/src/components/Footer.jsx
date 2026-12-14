import React from 'react';
import { Link } from 'react-router-dom';
import StayzaLogo from './StayzaLogo';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-24 md:pb-12 mt-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <StayzaLogo className="h-9" isDark={true} />
            </Link>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Stayza is India's highest-trusted student hostel, PG, and co-living rental discovery platform. 
              Find verified stays and connect directly with property owners without paying heavy broker commissions.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary-container">
              <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
              <span>10,000+ Physically Inspected Properties</span>
            </div>
          </div>

          {/* Column 2: Explore Stays */}
          <div className="space-y-3">
            <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider">Explore Stays</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Student Hostels</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Luxury Co-Living</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Girls Only PGs</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Boys Only PGs</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">1/2 BHK Flat Shares</Link></li>
            </ul>
          </div>

          {/* Column 3: For Property Owners */}
          <div className="space-y-3">
            <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider">For Property Owners</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/owner" className="hover:text-white transition-colors">Post Property Free</Link></li>
              <li><Link to="/owner" className="hover:text-white transition-colors">Owner Host Portal</Link></li>
              <li><Link to="/owner" className="hover:text-white transition-colors">Tenant Verification</Link></li>
              <li><Link to="/owner" className="hover:text-white transition-colors">Rent Agreement Guide</Link></li>
            </ul>
          </div>

          {/* Column 4: Support & Safety */}
          <div className="space-y-3">
            <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider">Support & Help</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#faq" className="hover:text-white transition-colors">FAQs & Help Center</a></li>
              <li><a href="#safety" className="hover:text-white transition-colors">Trust & Safety Guidelines</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Support</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Privacy Policy & Terms</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Stayza Technologies Inc. All rights reserved. Zero Brokerage Guarantee.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-slate-400 transition-colors">Privacy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-slate-400 transition-colors">Terms</a>
            <span>•</span>
            <a href="#sitemap" className="hover:text-slate-400 transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
