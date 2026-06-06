import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import DocsPanel from './components/DocsPanel';
import Home from './components/Home';
import SearchDiscover from './components/SearchDiscover';
import BarberProfileView from './components/BarberProfileView';
import BookingFlow from './components/BookingFlow';
import CustomerDashboard from './components/CustomerDashboard';
import BarberDashboardView from './components/BarberDashboardView';
import AdminDashboard from './components/AdminDashboard';
import AiAdvisor from './components/AiAdvisor';
import LiveChatDrawer from './components/LiveChatDrawer';

import { Barber, Service, Appointment } from './types';
import { INITIAL_APPOINTMENTS } from './data';

export default function App() {
  // Global States
  const [currentRoute, setRoute] = useState<string>('home');
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Role Simulator state
  const [currentUser, setCurrentUser] = useState({
    name: 'Alexander Mercer',
    email: 'alex@mercer.com',
    role: 'customer', // 'customer' | 'barber' | 'admin'
    phone: '+1 (555) 349-2311'
  });

  // State arrays for list selections passing down
  const [selectedBarberId, setSelectedBarberId] = useState<string>('b1');
  const [searchFilters, setSearchFilters] = useState({
    query: '',
    location: '',
    category: '',
    maxPrice: 100,
  });

  const [selectedServices, setSelectedServices] = useState<Service[]>([]);

  // Local state array for Appointments (allows immediate updates)
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);

  const addNewAppointmentLocally = (apt: Appointment) => {
    setAppointments(prev => [apt, ...prev]);
  };

  const updateAppointmentStatusLocally = (id: string, status: 'upcoming' | 'completed' | 'cancelled') => {
    setAppointments(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status,
          paymentStatus: status === 'completed' ? 'paid' : a.paymentStatus
        };
      }
      return a;
    }));
  };

  // Keep HTML root node tagged for RTL Arabic support & light mode class tags
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    root.setAttribute('lang', lang);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [lang, theme]);

  // Sync up roles state if changed from header selector
  const handleSetUserRole = (role: 'customer' | 'barber' | 'admin') => {
    if (role === 'customer') {
      setCurrentUser({
        name: 'Alexander Mercer',
        email: 'alex@mercer.com',
        role: 'customer',
        phone: '+1 (555) 349-2311'
      });
      setRoute('customer-dashboard');
    } else if (role === 'barber') {
      setCurrentUser({
        name: 'Marcus Vance',
        email: 'marcus@vance.com',
        role: 'barber',
        phone: '+1 (555) 901-2312'
      });
      setRoute('barber-dashboard');
    } else {
      setCurrentUser({
        name: 'Super Administrator',
        email: 'admin@barberbook.com',
        role: 'admin',
        phone: '+1 (555) 000-0000'
      });
      setRoute('admin-dashboard');
    }
  };

  // Render match route
  const renderViewContent = () => {
    switch (currentRoute) {
      case 'home':
        return (
          <Home
            setRoute={setRoute}
            lang={lang}
            theme={theme}
            setSelectedBarberId={setSelectedBarberId}
            setSearchFilters={setSearchFilters}
          />
        );
      case 'search':
        return (
          <SearchDiscover
            setRoute={setRoute}
            setSelectedBarberId={setSelectedBarberId}
            filters={searchFilters}
            setSearchFilters={setSearchFilters}
            theme={theme}
          />
        );
      case 'barber-profile':
        return (
          <BarberProfileView
            barberId={selectedBarberId}
            setRoute={setRoute}
            lang={lang}
            theme={theme}
            setSelectedServices={setSelectedServices}
            themeMode={theme}
          />
        );
      case 'book-appointment':
        return (
          <BookingFlow
            setRoute={setRoute}
            lang={lang}
            theme={theme}
            selectedServices={selectedServices}
            barberId={selectedBarberId}
            currentUser={currentUser}
            addNewAppointmentLocally={addNewAppointmentLocally}
            themeMode={theme}
          />
        );
      case 'customer-dashboard':
        return (
          <CustomerDashboard
            setRoute={setRoute}
            lang={lang}
            theme={theme}
            appointments={appointments}
            updateAppointmentStatusLocally={updateAppointmentStatusLocally}
          />
        );
      case 'barber-dashboard':
        return (
          <BarberDashboardView
            setRoute={setRoute}
            lang={lang}
            theme={theme}
            appointments={appointments}
            updateAppointmentStatusLocally={updateAppointmentStatusLocally}
          />
        );
      case 'admin-dashboard':
        return (
          <AdminDashboard
            setRoute={setRoute}
            lang={lang}
            theme={theme}
          />
        );
      case 'ai-advisor':
        return (
          <AiAdvisor
            setRoute={setRoute}
            lang={lang}
            theme={theme}
            setSelectedBarberId={setSelectedBarberId}
          />
        );
      case 'chat-drawer':
        return (
          <LiveChatDrawer
            setRoute={setRoute}
            lang={lang}
            theme={theme}
          />
        );
      case 'architecture':
        return (
          <DocsPanel
            setRoute={setRoute}
            lang={lang}
          />
        );
      default:
        return (
          <Home
            setRoute={setRoute}
            lang={lang}
            theme={theme}
            setSelectedBarberId={setSelectedBarberId}
            setSearchFilters={setSearchFilters}
          />
        );
    }
  };

  return (
    <div id="root-theme-wrapper" className={`flex flex-col min-h-screen ${theme === 'dark' ? 'velvet-dark' : 'bg-zinc-50'}`}>
      
      {/* Absolute notification helper if is in Arabic Mode */}
      {lang === 'ar' && (
        <div className="bg-amber-400 text-zinc-950 text-xs py-1.5 font-bold tracking-wider text-center" id="arabic-notification-banner">
          ✦ تم تفعيل المحاذاة العربية الشاملة (RTL). تصفح رائع ومريح!
        </div>
      )}

      <Header
        currentRoute={currentRoute}
        setRoute={setRoute}
        theme={theme}
        setTheme={setTheme}
        lang={lang}
        setLang={setLang}
        currentUser={currentUser as any}
        setCurrentUser={handleSetUserRole as any}
      />

      <main className="flex-1 pb-16">
        {renderViewContent()}
      </main>

      <Footer
        setRoute={setRoute}
        theme={theme}
      />
    </div>
  );
}
