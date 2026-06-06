import React from 'react';
import { Scissors, Globe, Moon, Sun, User, Lock, Database, Code, ShieldCheck } from 'lucide-react';
import { ARABIC_TRANSLATIONS } from '../data';

interface HeaderProps {
  currentRoute: string;
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  setLang: (lang: 'en' | 'ar') => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  currentUser: { name: string; role: 'customer' | 'barber' | 'admin' };
  setCurrentUser: (user: { id: string; email: string; name: string; role: 'customer' | 'barber' | 'admin'; loyaltyPoints: number; joinedAt: string }) => void;
}

export default function Header({
  currentRoute,
  setRoute,
  lang,
  setLang,
  theme,
  setTheme,
  currentUser,
  setCurrentUser,
}: HeaderProps) {
  const t = (key: string) => {
    if (lang === 'ar' && ARABIC_TRANSLATIONS[key]) {
      return ARABIC_TRANSLATIONS[key];
    }
    // English default
    const map: Record<string, string> = {
      'logo_name': 'BarberBook',
      'home': 'Home',
      'find_barber': 'Find a Barber',
      'services': 'Our Services',
      'ai_advisor': 'AI Barber Expert',
      'dashboard': 'Dashboard',
      'sign_in': 'Sign In',
      'sign_up': 'Sign Up',
      'sign_out': 'Sign Out',
      'mode_light': 'Light Theme',
      'mode_dark': 'Dark Theme',
      'working_hours': 'Working Hours',
    };
    return map[key] || key;
  };

  const handleRoleSwitch = (role: 'customer' | 'barber' | 'admin') => {
    if (role === 'customer') {
      setCurrentUser({
        id: 'u1',
        email: 'alex@mercer.com',
        name: 'Alex Mercer',
        role: 'customer',
        loyaltyPoints: 120,
        joinedAt: '2026-01-10'
      });
      setRoute('customer-dashboard');
    } else if (role === 'barber') {
      setCurrentUser({
        id: 'b1',
        email: 'marcus.vance@barberbook.com',
        name: 'Marcus Vance',
        role: 'barber',
        loyaltyPoints: 0,
        joinedAt: '2025-06-12'
      });
      setRoute('barber-dashboard');
    } else if (role === 'admin') {
      setCurrentUser({
        id: 'admin-1',
        email: 'admin@barberbook.com',
        name: 'Sovereign Admin',
        role: 'admin',
        loyaltyPoints: 0,
        joinedAt: '2025-01-01'
      });
      setRoute('admin-dashboard');
    }
  };

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${
      theme === 'dark' ? 'bg-zinc-950/90 border-zinc-900 text-zinc-100' : 'bg-white/90 border-zinc-200 text-zinc-800'
    }`} id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button 
            onClick={() => setRoute('home')} 
            className="flex items-center gap-2 text-left hover:opacity-90 transition-opacity"
            id="header-logo-btn"
          >
            <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-zinc-900 border border-amber-500/30' : 'bg-zinc-100 border border-amber-600/30'}`}>
              <Scissors className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-widest uppercase font-serif block">
                {t('logo_name')}
              </span>
              <span className="text-[9px] uppercase tracking-widest text-amber-500 block font-mono">
                LUXURY GROOMING
              </span>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6" id="header-nav-list">
            <button 
              onClick={() => setRoute('home')}
              className={`text-sm font-medium transition-colors hover:text-amber-400 ${currentRoute === 'home' ? 'text-amber-400' : ''}`}
            >
              {t('home')}
            </button>
            <button 
              onClick={() => setRoute('search')}
              className={`text-sm font-medium transition-colors hover:text-amber-400 ${currentRoute === 'search' ? 'text-amber-400' : ''}`}
            >
              {t('find_barber')}
            </button>
            <button 
              onClick={() => setRoute('ai-advisor')}
              className={`text-sm font-medium transition-colors hover:text-amber-400 flex items-center gap-1.5 ${currentRoute === 'ai-advisor' ? 'text-amber-400' : ''}`}
            >
              <Globe className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              {t('ai_advisor')}
            </button>
            <button 
              onClick={() => {
                if (currentUser.role === 'customer') setRoute('customer-dashboard');
                if (currentUser.role === 'barber') setRoute('barber-dashboard');
                if (currentUser.role === 'admin') setRoute('admin-dashboard');
              }}
              className={`text-sm font-medium transition-colors hover:text-amber-400 ${['customer-dashboard', 'barber-dashboard', 'admin-dashboard'].includes(currentRoute) ? 'text-amber-400' : ''}`}
            >
              {t('dashboard')}
            </button>
            <button 
              onClick={() => setRoute('architecture')}
              className={`text-sm font-medium transition-colors hover:text-amber-400 flex items-center gap-1 text-amber-400/90 hover:text-amber-300`}
            >
              <Code className="w-3.5 h-3.5" /> Blueprint Docs
            </button>
          </nav>

          {/* Controls & Quick Actions */}
          <div className="flex items-center gap-3">
            {/* Language Switch */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                theme === 'dark' ? 'hover:bg-zinc-900 bg-zinc-900/50' : 'hover:bg-zinc-100 bg-zinc-50'
              }`}
              title="Switch language"
              id="lang-selector"
            >
              <Globe className="w-4 h-4 text-amber-500" />
              <span className="hidden sm:inline">{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark' ? 'hover:bg-zinc-900 text-zinc-400 hover:text-zinc-100' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-950'
              }`}
              title="Toggle theme"
              id="theme-toggler"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-zinc-600" />}
            </button>

            {/* Demo Role Switcher Capsule - invaluable for presentation! */}
            <div className={`hidden lg:flex items-center gap-1 border p-1 rounded-xl text-xs font-mono font-medium ${
              theme === 'dark' ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-50 border-zinc-300'
            }`} id="demo-role-switcher">
              <span className="text-[10px] text-zinc-500 pl-1 uppercase tracking-wider">Demo:</span>
              <button
                onClick={() => handleRoleSwitch('customer')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  currentUser.role === 'customer'
                    ? 'bg-amber-400/20 text-amber-400 border border-amber-500/30'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
                title="Log in as Customer"
              >
                Client
              </button>
              <button
                onClick={() => handleRoleSwitch('barber')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  currentUser.role === 'barber'
                    ? 'bg-amber-400/20 text-amber-400 border border-amber-500/30'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
                title="Log in as Barber"
              >
                Barber
              </button>
              <button
                onClick={() => handleRoleSwitch('admin')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  currentUser.role === 'admin'
                    ? 'bg-amber-400/20 text-amber-400 border border-amber-500/30'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
                title="Log in as Platform Admin"
              >
                Admin
              </button>
            </div>

            {/* Profile Sign-in Simulator Button */}
            <div className="relative group">
              <button
                onClick={() => {
                  if (currentUser.role === 'customer') setRoute('customer-dashboard');
                  else if (currentUser.role === 'barber') setRoute('barber-dashboard');
                  else setRoute('admin-dashboard');
                }}
                className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  theme === 'dark'
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:border-amber-500/30'
                    : 'bg-zinc-100 border-zinc-200 text-zinc-800 hover:border-amber-600/30'
                }`}
                id="profile-action-btn"
              >
                <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-zinc-950 font-bold uppercase overflow-hidden">
                  {currentUser.name ? currentUser.name[0] : <User className="w-3.5 h-3.5" />}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="font-medium text-[11px] truncate max-w-[80px]">{currentUser.name}</p>
                  <p className="text-[9px] text-amber-500 capitalize leading-none">{currentUser.role}</p>
                </div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
