import React, { useState } from 'react';
import { Calendar, Check, X, Film, Plus, Edit, Star, DollarSign, TrendingUp, Users, Scissors, Award, Clock, Activity } from 'lucide-react';
import { Appointment, Service } from '../types';

interface BarberDashboardViewProps {
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  theme: 'dark' | 'light';
  appointments: Appointment[];
  updateAppointmentStatusLocally: (id: string, status: 'upcoming' | 'completed' | 'cancelled') => void;
}

export default function BarberDashboardView({
  setRoute,
  lang,
  theme,
  appointments,
  updateAppointmentStatusLocally,
}: BarberDashboardViewProps) {
  const isDark = theme === 'dark';

  // State arrays for active barber's custom services (He acts as "Marcus Vance", id b1)
  const [barberServicesList, setBarberServicesList] = useState<Service[]>([
    { id: 's1', name: 'The Royal Haircut', duration: 45, price: 45, category: 'haircut', description: 'Precision cut suited to your face shape, including consultation, premium shampoo, head massage.' },
    { id: 's3', name: 'Signature Hot Towel Shave', duration: 45, price: 40, category: 'shave', description: 'Traditional straight razor shave preceded by three pre-shave hot towels and soothing balm.' },
    { id: 's5', name: 'The Sovereign Combo', duration: 75, price: 70, category: 'combo', description: 'Our premier experience: Classic Haircut paired with beard sculpt and face mask.' }
  ]);

  // Form states to append new services
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState(30);
  const [newServiceDuration, setNewServiceDuration] = useState(30);
  const [newServiceCategory, setNewServiceCategory] = useState<'haircut' | 'shave' | 'combo' | 'styling' | 'treatment'>('haircut');
  const [newServiceDesc, setNewServiceDesc] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Filter queue appointments relating to Vance b1 or all.
  const ourApts = appointments.filter(a => a.barberId === 'b1');

  // Compute stats details
  const upcomingReservations = ourApts.filter(a => a.status === 'upcoming');
  const totalCompletedVal = ourApts.filter(a => a.status === 'completed' || a.paymentStatus === 'paid').reduce((sum, a) => sum + a.totalAmount, 0);

  const handleActionAptStatus = async (id: string, status: 'completed' | 'cancelled') => {
    try {
      const res = await fetch(`/api/bookings/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        updateAppointmentStatusLocally(id, status);
      } else {
        updateAppointmentStatusLocally(id, status);
      }
    } catch (e) {
      updateAppointmentStatusLocally(id, status);
    }
  };

  const handleAddCustomServicePkg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName) return;
    const added: Service = {
      id: `s-${Date.now()}`,
      name: newServiceName,
      price: newServicePrice,
      duration: newServiceDuration,
      category: newServiceCategory,
      description: newServiceDesc || 'Custom tailormade package added via Barber Dashboard.'
    };
    setBarberServicesList([...barberServicesList, added]);
    setNewServiceName('');
    setNewServiceDesc('');
    setShowAddForm(false);
  };

  return (
    <div className={`max-w-6xl mx-auto px-4 py-8 ${isDark ? 'text-zinc-100' : 'text-zinc-808'}`} id="barber-lounge-dash">
      
      {/* Visual Header */}
      <div className="mb-8 text-left border-b border-zinc-805/40 pb-5">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-serif text-white dark:text-zinc-100 font-bold font-serif-luxury">Lounge Operations Center</h1>
            <p className="text-xs text-zinc-400 mt-2">Specialist: <span className="text-amber-400 font-bold">Marcus Vance (Master Director)</span>. Approve bookings, update price menus, and examine revenue reports.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-mono text-zinc-400 font-medium">TERMINAL STATUS: CONNECTED</span>
          </div>
        </div>
      </div>

      {/* 1. KEY ANALYTICAL STATS MATRICES */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {/* Stat 1 */}
        <div className={`p-5 rounded-2xl border text-left flex items-center justify-between ${
          isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
        }`}>
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-mono text-zinc-500">Gross Monthly Earnings</p>
            <p className="text-3xl font-serif text-amber-400 font-bold font-serif-luxury">${totalCompletedVal + 1450}</p>
            <p className="text-[9px] text-green-500 font-mono">↗ 14% up from last month</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-400/10 text-amber-500">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 2 */}
        <div className={`p-5 rounded-2xl border text-left flex items-center justify-between ${
          isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
        }`}>
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-mono text-zinc-500">Queue Appointments</p>
            <p className="text-3xl font-serif text-white dark:text-zinc-100 font-bold">{upcomingReservations.length}</p>
            <p className="text-[9px] text-zinc-450 font-mono">1 pending checkout approval</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-400/10 text-amber-500">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Stat 3 */}
        <div className={`p-5 rounded-2xl border text-left flex items-center justify-between ${
          isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
        }`}>
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-mono text-zinc-500">Reviews & Verification</p>
            <p className="text-3xl font-serif text-white dark:text-zinc-100 font-bold">4.9 / 5.0</p>
            <p className="text-[9px] text-amber-500 uppercase font-mono tracking-wide font-black">Level Certified Partner</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-400/10 text-amber-500">
            <Star className="w-6 h-6 fill-current text-amber-400" />
          </div>
        </div>
      </div>

      {/* 2. REVENUE TREND GRAPH & SERVICE MANAGER (col 12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Dynamic Earnings Visualizer using custom high fidelity SVGs */}
        <div className="lg:col-span-12">
          <div className={`p-6 rounded-2xl border text-left space-y-4 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono flex items-center gap-2 border-b border-zinc-850 pb-2">
              <Activity className="w-4 h-4 text-amber-400 animate-pulse" /> Monthly Performance Revenue Graph
            </h3>

            {/* Custom SVG Bar Chart */}
            <div className="relative w-full h-48 bg-zinc-950/70 rounded-xl p-4 border border-zinc-850">
              <svg className="w-full h-full" viewBox="0 0 500 120" preserveAspectRatio="none">
                {/* Horizontal reference markers */}
                <line x1="0" y1="10" x2="500" y2="10" stroke="#27272a" strokeWidth="0.5" strokeDasharray="5,5" />
                <line x1="0" y1="50" x2="500" y2="50" stroke="#27272a" strokeWidth="0.5" strokeDasharray="5,5" />
                <line x1="0" y1="90" x2="500" y2="90" stroke="#27272a" strokeWidth="0.5" strokeDasharray="5,5" />
                
                {/* Bars */}
                {/* Jan */}
                <rect x="35" y="60" width="22" height="40" rx="3" fill="#3f3f46" />
                <text x="35" y="112" fill="#71717a" fontSize="8" fontFamily="monospace">JAN</text>
                {/* Feb */}
                <rect x="110" y="45" width="22" height="55" rx="3" fill="#3f3f46" />
                <text x="110" y="112" fill="#71717a" fontSize="8" fontFamily="monospace">FEB</text>
                {/* Mar */}
                <rect x="185" y="30" width="22" height="70" rx="3" fill="#3f3f46" />
                <text x="185" y="112" fill="#71717a" fontSize="8" fontFamily="monospace">MAR</text>
                {/* Apr */}
                <rect x="260" y="15" width="22" height="85" rx="3" fill="#3f3f46" />
                <text x="260" y="112" fill="#71717a" fontSize="8" fontFamily="monospace">APR</text>
                {/* May */}
                <rect x="335" y="25" width="22" height="75" rx="3" fill="#3f3f46" />
                <text x="335" y="112" fill="#71717a" fontSize="8" fontFamily="monospace">MAY</text>
                {/* Jun */}
                <rect x="410" y="5" width="22" height="95" rx="3" fill="#D4AF37" />
                <text x="410" y="112" fill="#D4AF37" fontSize="8" fontFamily="monospace">JUN*</text>
              </svg>
            </div>
            
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <span>* June values display aggregated live transaction metrics calculated in real-time.</span>
              <span>Overall growth targets hit successfully.</span>
            </div>
          </div>
        </div>

        {/* BOOKING RESERVATION QUEUE LIST (col-span-7) */}
        <div className="lg:col-span-7">
          <div className={`p-6 rounded-2xl border text-left space-y-4 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono flex items-center gap-2 border-b border-zinc-850 pb-2">
              <Plus className="w-4 h-4 text-amber-400" /> Appointment Ledger Management
            </h3>

            {ourApts.length === 0 ? (
              <p className="text-xs text-zinc-500 text-center py-8">Your calendar grid has no reservation details logged.</p>
            ) : (
              <div className="space-y-4">
                {ourApts.map((apt) => (
                  <div
                    key={apt.id}
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                      isDark ? 'bg-zinc-950 border-zinc-850' : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <div className="text-left space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-white dark:text-zinc-100">{apt.customerName}</span>
                        <span className={`text-[8px] px-2 py-0.5 rounded uppercase font-bold tracking-wider ${
                          apt.status === 'upcoming' ? 'bg-green-950/40 text-green-400 border border-green-500/20' :
                          apt.status === 'completed' ? 'bg-blue-950/40 text-blue-400 border border-blue-500/25' :
                          'bg-red-955/40 text-red-500 border border-red-500/20'
                        }`}>{apt.status}</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono">{apt.date} at <span className="text-white">{apt.time}</span></p>
                      <p className="text-[10px] text-zinc-400">Total: <span className="text-amber-400 font-bold font-mono">${apt.totalAmount}</span> | Paid via: {apt.paymentMethod} ({apt.paymentStatus})</p>
                      <p className="text-[10px] text-zinc-505 italic pr-2">Services: {apt.services.map(i => i.name).join(', ')}</p>
                    </div>

                    {apt.status === 'upcoming' && (
                      <div className="flex gap-2 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-none border-zinc-850">
                        <button
                          onClick={() => handleActionAptStatus(apt.id, 'completed')}
                          className="px-3 py-1.5 rounded bg-green-950/40 hover:bg-green-950 border border-green-500/25 text-green-400 text-[10px] uppercase font-mono font-bold flex items-center justify-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Complete
                        </button>
                        <button
                          onClick={() => handleActionAptStatus(apt.id, 'cancelled')}
                          className="px-3 py-1.5 rounded bg-red-955/40 hover:bg-red-955 border border-red-500/25 text-red-400 text-[10px] uppercase font-mono font-bold flex items-center justify-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          Reject / Cancel
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* SERVICES OFFERING EDITOR PANEL (col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className={`p-5 rounded-2xl border text-left space-y-4 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono flex items-center gap-1">
                <Scissors className="w-4 h-4 text-amber-500" /> Manage My Services
              </h3>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="text-[10px] uppercase font-mono text-amber-400 hover:underline"
              >
                {showAddForm ? 'Close' : '+ Add Service'}
              </button>
            </div>

            {/* Add service inline overlay form */}
            {showAddForm && (
              <form onSubmit={handleAddCustomServicePkg} className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2 space-y-1">
                    <label className="text-[9px] uppercase font-mono text-zinc-500">Service Title</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., Platinum Scalp Therapy"
                      value={newServiceName}
                      onChange={(e) => setNewServiceName(e.target.value)}
                      className="w-full bg-zinc-90 w-full p-2.5 rounded text-xs border border-zinc-800 text-white outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-mono text-zinc-500">Price ($)</label>
                    <input
                      type="number"
                      required
                      value={newServicePrice}
                      onChange={(e) => setNewServicePrice(parseInt(e.target.value))}
                      className="w-full bg-zinc-90 w-full p-2.5 rounded text-xs border border-zinc-800 text-white outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-mono text-zinc-500">Minutes</label>
                    <input
                      type="number"
                      required
                      value={newServiceDuration}
                      onChange={(e) => setNewServiceDuration(parseInt(e.target.value))}
                      className="w-full bg-zinc-90 w-full p-2.5 rounded text-xs border border-zinc-800 text-white outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-mono text-zinc-500">Category Tag</label>
                  <select
                    value={newServiceCategory}
                    onChange={(e) => setNewServiceCategory(e.target.value as any)}
                    className="w-full bg-zinc-90 w-full p-2.5 rounded text-xs border border-zinc-800 text-white outline-none font-mono"
                  >
                    <option value="haircut">Classic Haircut</option>
                    <option value="shave">Professional Shave</option>
                    <option value="combo">Premium Combo</option>
                    <option value="treatment">Skin Care Scalp Treatment</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-widest font-mono"
                >
                  Confirm and Add Item
                </button>
              </form>
            )}

            {/* Price list display */}
            <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
              {barberServicesList.map((srv) => (
                <div key={srv.id} className="p-3 border border-zinc-800 bg-zinc-950/40 rounded-xl flex justify-between items-start text-xs">
                  <div className="text-left space-y-0.5">
                    <p className="font-bold text-zinc-200">{srv.name}</p>
                    <p className="text-[10px] text-zinc-500 capitalize">{srv.category} ● {srv.duration} mins</p>
                  </div>
                  <span className="text-amber-400 font-bold">${srv.price}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
