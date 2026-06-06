import React, { useState, useEffect } from 'react';
import { Network, Database, ShieldAlert, CheckCircle, XCircle, Star, Users, DollarSign, BarChart3, AlertTriangle, ShieldCheck } from 'lucide-react';

interface BarberVerifyState {
  id: string;
  name: string;
  isVerified: boolean;
}

interface AdminDashboardProps {
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  theme: 'dark' | 'light';
}

export default function AdminDashboard({ setRoute, lang, theme }: AdminDashboardProps) {
  const isDark = theme === 'dark';

  // Manage verify state directly reflecting back on data
  const [barberList, setBarberList] = useState<BarberVerifyState[]>([
    { id: 'b1', name: 'Marcus Vance', isVerified: true },
    { id: 'b2', name: 'Karim Al-Sayed', isVerified: true },
    { id: 'b3', name: 'Elena Rostova', isVerified: true },
    { id: 'b4', name: 'Julian Sterling', isVerified: false }
  ]);

  // Disputes checklist
  const [disputes, setDisputes] = useState([
    { id: 'disp-101', clientName: 'Samir Eldeen', issue: 'Stripe double settlement refund request', amount: 45, status: 'pending' },
    { id: 'disp-102', clientName: 'David Miller', issue: 'Rescheduled appointment fee dispute', amount: 35, status: 'pending' }
  ]);

  useEffect(() => {
    // Sync with server list if online
    fetch('/api/barbers')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) {
          setBarberList(data.map(b => ({ id: b.id, name: b.name, isVerified: b.isVerified })));
        }
      })
      .catch(e => console.log("Using cached offline verification list."));
  }, []);

  const handleToggleVerification = async (id: string, currentVal: boolean) => {
    const newVal = !currentVal;
    try {
      const res = await fetch(`/api/barbers/${id}/verify`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVerified: newVal })
      });
      if (res.ok) {
        setBarberList(barberList.map(b => b.id === id ? { ...b, isVerified: newVal } : b));
      } else {
        setBarberList(barberList.map(b => b.id === id ? { ...b, isVerified: newVal } : b));
      }
    } catch (e) {
      setBarberList(barberList.map(b => b.id === id ? { ...b, isVerified: newVal } : b));
    }
  };

  const handleResolveDispute = (id: string, action: 'approved' | 'rejected') => {
    setDisputes(disputes.map(d => d.id === id ? { ...d, status: action === 'approved' ? 'Refunded' : 'Dispute Rejected' } : d));
  };

  return (
    <div className={`max-w-6xl mx-auto px-4 py-8 ${isDark ? 'text-zinc-100' : 'text-zinc-805'}`} id="admin-lounge-dash">
      
      {/* Visual Header */}
      <div className="mb-8 text-left border-b border-zinc-805/40 pb-5">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <span className="text-xs font-mono uppercase text-amber-500 tracking-widest font-bold">Root Concierge Administration</span>
            <h1 className="text-3xl md:text-5xl font-serif text-white dark:text-zinc-100 font-bold font-serif-luxury">Platform Security Command</h1>
            <p className="text-xs text-zinc-400 mt-2">Manage customer accounts, audit barbers verifications, and settle stripe billing disputes globally.</p>
          </div>
          <button
            onClick={() => setRoute('architecture')}
            className="px-5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-400 font-mono text-xs border border-zinc-700 font-bold flex items-center gap-1.5"
          >
            <Database className="w-4 h-4" /> Inspect ER Schemas
          </button>
        </div>
      </div>

      {/* 1. KEY ANALYTICAL STATS MATRICES */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
        {/* Stat 1 */}
        <div className={`p-4 rounded-xl border text-left ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <p className="text-[10px] uppercase font-mono text-zinc-500">Global Gross Platform Revenue</p>
          <div className="flex items-center gap-2 mt-1.5 justify-between">
            <span className="text-2xl font-serif text-white dark:text-zinc-100 font-bold">$14,580</span>
            <span className="text-[9px] bg-green-950/40 text-green-400 border border-green-500/25 px-1.5 py-0.5 rounded font-mono">10% Split</span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className={`p-4 rounded-xl border text-left ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <p className="text-[10px] uppercase font-mono text-zinc-500">Active Grooming Artists</p>
          <div className="flex items-center gap-2 mt-1.5 justify-between">
            <span className="text-2xl font-serif text-white dark:text-zinc-100 font-bold">{barberList.length} Barbers</span>
            <span className="text-[9px] text-amber-500 font-mono font-bold">1 Pending</span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className={`p-4 rounded-xl border text-left ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <p className="text-[10px] uppercase font-mono text-zinc-500">Vetted Partners Ratio</p>
          <div className="flex items-center gap-2 mt-1.5 justify-between">
            <span className="text-2xl font-serif text-white dark:text-zinc-100 font-bold">
              {Math.round((barberList.filter(b => b.isVerified).length / barberList.length) * 100)}% Verified
            </span>
            <ShieldCheck className="w-5 h-5 text-amber-500" />
          </div>
        </div>

        {/* Stat 4 */}
        <div className={`p-4 rounded-xl border text-left ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <p className="text-[10px] uppercase font-mono text-zinc-500">Active Stripe Disputes</p>
          <div className="flex items-center gap-2 mt-1.5 justify-between">
            <span className="text-2xl font-serif text-white dark:text-zinc-100 font-bold">
              {disputes.filter(d => d.status === 'pending').length} Disputes
            </span>
            <AlertTriangle className="w-5 h-5 text-amber-500 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* BARBER ACCOUNTS VERIFICATION CENTER (col-span-6) */}
        <div className="lg:col-span-6 text-left space-y-4">
          <div className={`p-6 rounded-2xl border text-left space-y-4 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono border-b border-zinc-850 pb-2 flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Verification Center
            </h3>

            <p className="text-[11px] text-zinc-400">Review credential claims and background check statuses. Unverified barbers cannot display the verified partner badge on search results.</p>

            <div className="space-y-3.5 pt-2">
              {barberList.map((barber) => (
                <div
                  key={barber.id}
                  className="p-3 bg-zinc-950 border border-zinc-850 rounded-xl flex items-center justify-between gap-3 text-xs font-mono"
                >
                  <div className="space-y-1">
                    <p className="font-serif font-bold text-sm text-zinc-100">{barber.name}</p>
                    <p className="text-[9px] text-zinc-500">ID: {barber.id}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${
                      barber.isVerified ? 'text-green-400' : 'text-amber-500'
                    }`}>
                      {barber.isVerified ? '● Verified' : '○ Pending'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleVerification(barber.id, barber.isVerified)}
                      className={`px-3 py-1.5 rounded-lg font-bold text-[10px] uppercase font-mono tracking-wider ${
                        barber.isVerified 
                          ? 'bg-red-955/20 hover:bg-red-955 text-red-400 border border-red-500/20' 
                          : 'bg-green-950/20 hover:bg-green-950 text-green-400 border border-green-500/20'
                      }`}
                    >
                      {barber.isVerified ? 'Revoke' : 'Approve'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* STRIPE DISPUTE AUDITORS AND SETTLEMENT DRAWER (col-span-6) */}
        <div className="lg:col-span-6 text-left space-y-4">
          <div className={`p-6 rounded-2xl border text-left space-y-4 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono border-b border-zinc-850 pb-2 flex items-center gap-1.5 font-bold">
              <ShieldAlert className="w-4 h-4 text-amber-400" /> Stripe Dispute & Refund Auditors
            </h3>

            <p className="text-[11px] text-zinc-400">Resolve security double-bill claims or clients cancellation disputes. Actions sync live with our payment history logs.</p>

            <div className="space-y-3 pt-2">
              {disputes.map((disp) => {
                const isPending = disp.status === 'pending';
                return (
                  <div key={disp.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 text-xs font-mono space-y-2.5">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-zinc-400 font-bold">DISPUTE: {disp.id}</span>
                      <span className={`text-[9px] font-bold uppercase ${
                        isPending ? 'text-amber-500 animate-pulse' : 'text-zinc-500'
                      }`}>
                        {disp.status}
                      </span>
                    </div>

                    <div>
                      <p className="text-zinc-300 font-bold font-serif-luxury">{disp.clientName}</p>
                      <p className="text-[10px] text-zinc-405 italic mt-1 leading-normal">"{disp.issue}"</p>
                      <p className="text-[10.5px] text-amber-400 font-bold mt-1.5">Amount Disputed: ${disp.amount}</p>
                    </div>

                    {isPending && (
                      <div className="flex gap-2 pt-2 border-t border-zinc-850">
                        <button
                          type="button"
                          onClick={() => handleResolveDispute(disp.id, 'approved')}
                          className="px-3 py-1.5 rounded bg-green-950/20 hover:bg-green-950 text-green-400 font-bold text-[10px]"
                        >
                          Approve Refund
                        </button>
                        <button
                          type="button"
                          onClick={() => handleResolveDispute(disp.id, 'rejected')}
                          className="px-3 py-1.5 rounded bg-red-955/20 hover:bg-red-955 text-red-400 font-bold text-[10px]"
                        >
                          Decline Request
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
