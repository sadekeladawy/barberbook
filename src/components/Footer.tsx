import React from 'react';
import { Scissors, Shield, ShieldCheck, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  setRoute: (route: string) => void;
  theme: 'dark' | 'light';
}

export default function Footer({ setRoute, theme }: FooterProps) {
  const isDark = theme === 'dark';

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isDark ? 'bg-zinc-950 border-zinc-900 text-zinc-400' : 'bg-zinc-50 border-zinc-200 text-zinc-600'
    }`} id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Manifesto */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-amber-400">
                <Scissors className="w-5 h-5 text-black" />
              </div>
              <span className={`text-lg font-bold font-serif uppercase tracking-widest ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                BarberBook
              </span>
            </div>
            <p className="text-xs leading-relaxed">
              Serving the modern gentleman with a masterclass curation of traditional hot towel shaves, razor contours, scalp therapies, and avant-garde styles. Designed with meticulous attention to detail.
            </p>
            <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-widest text-amber-500">
              <ShieldCheck className="w-3.5 h-3.5" /> LUXURY VERIFIED MARKETS
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              Discover
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setRoute('search')} className="hover:text-amber-400 transition-colors">
                  Find a Master Barber
                </button>
              </li>
              <li>
                <button onClick={() => setRoute('ai-advisor')} className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  AI Haircut Advisor <span className="bg-amber-400/20 text-amber-500 text-[8px] px-1 py-0.5 rounded uppercase font-bold">New</span>
                </button>
              </li>
              <li>
                <button onClick={() => setRoute('architecture')} className="hover:text-amber-400 transition-colors">
                  Platform Architecture
                </button>
              </li>
              <li>
                <button onClick={() => setRoute('faq')} className="hover:text-amber-400 transition-colors">
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Policies */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              Policies & Support
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setRoute('terms')} className="hover:text-amber-400 transition-colors">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={() => setRoute('privacy')} className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => setRoute('contact')} className="hover:text-amber-400 transition-colors">
                  Contact Support
                </button>
              </li>
              <li>
                <span className="flex items-center gap-1.5 opacity-70">
                  <Shield className="w-3.5 h-3.5" /> PCI-DSS Secure Payments
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
              The Lounge HQ
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>722 Lexington Ave, Midtown Executive Hub, New York, NY 10022</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>+1 (212) 555-0180</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>concierge@barberbook.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom line */}
        <div className="border-t border-zinc-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} BarberBook International Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered server-side on <span className="text-amber-400 font-mono">Cloud Run</span> <ExternalLink className="w-3 h-3 text-amber-400" />
          </p>
        </div>
      </div>
    </footer>
  );
}
