import React, { useState } from 'react';
import { Calendar, Star, DollarSign, Award, Grid, Trash2, ShieldCheck, Zap, Sparkles, Receipt, Gift } from 'lucide-react';
import { Appointment } from '../types';

interface CustomerDashboardProps {
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  theme: 'dark' | 'light';
  appointments: Appointment[];
  updateAppointmentStatusLocally: (id: string, status: 'upcoming' | 'completed' | 'cancelled') => void;
}

export default function CustomerDashboard({
  setRoute,
  lang,
  theme,
  appointments,
  updateAppointmentStatusLocally,
}: CustomerDashboardProps) {
  const isDark = theme === 'dark';

  // State elements for virtual point redemption simulators
  const [userPoints, setUserPoints] = useState(250);
  const [unlockedCodes, setUnlockedCodes] = useState<string[]>([]);
  const [pointsRedeemMessage, setPointsRedeemMessage] = useState('');

  const customerApts = appointments.filter(a => a.customerId === 'u1');

  const handleCancelBooking = async (id: string) => {
    if (confirm('Are you absolutely sure you wish to cancel this booking?')) {
      try {
        const res = await fetch(`/api/bookings/${id}/status`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'cancelled' })
        });
        if (res.ok) {
          updateAppointmentStatusLocally(id, 'cancelled');
        } else {
          updateAppointmentStatusLocally(id, 'cancelled');
        }
      } catch (e) {
        updateAppointmentStatusLocally(id, 'cancelled');
      }
    }
  };

  const handleRedeemLoyaltyPoints = (pointsRequired: number, couponCode: string, prizeTitle: string) => {
    setPointsRedeemMessage('');
    if (userPoints < pointsRequired) {
      setPointsRedeemMessage('❌ Insufficient balance! Book more sessions to accumulate royalty points.');
      return;
    }
    setUserPoints(userPoints - pointsRequired);
    setUnlockedCodes([...unlockedCodes, couponCode]);
    setPointsRedeemMessage(`🎉 Unlocked! Copy code "${couponCode}" to redeem your ${prizeTitle} during checkout.`);
  };

  return (
    <div className={`max-w-6xl mx-auto px-4 py-8 ${isDark ? 'text-zinc-100' : 'text-zinc-805'}`} id="customer-dashboard">
      
      {/* Visual greeting card banner */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="text-left">
          <h1 className="text-3xl md:text-5xl font-serif text-white dark:text-zinc-100 font-bold font-serif-luxury">Welcome, Guest Patron</h1>
          <p className="text-xs text-zinc-400 mt-2">Manage appointments, monitor loyalty status, and unlock exclusive rewards.</p>
        </div>
        <button
          onClick={() => setRoute('search')}
          className="px-6 py-3 rounded-xl bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-widest hover:bg-amber-300 transition-colors"
        >
          Book New Grooming Session
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Ledger layout of reservations (col-span-8) */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className={`p-6 rounded-2xl border text-left space-y-4 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono flex items-center gap-2 border-b border-zinc-850 pb-2">
              <Calendar className="w-4 h-4 text-amber-400" /> Active Booking Logs ({customerApts.length})
            </h3>

            {customerApts.length === 0 ? (
              <div className="p-8 text-center space-y-3">
                <p className="text-zinc-400 text-xs">You have no upcoming or historic reservations logged.</p>
                <button
                  onClick={() => setRoute('search')}
                  className="px-4 py-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-500 text-xs text-bold uppercase font-mono font-bold"
                >
                  Schedule Your First Cut
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {customerApts.map((apt) => (
                  <div
                    key={apt.id}
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                      isDark ? 'bg-zinc-950/70 border-zinc-850' : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Barber mini circular avatar */}
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-950 border border-amber-500/10">
                        <img src={apt.barberAvatar} alt={apt.barberName} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-left space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-xs">
                          <span className="text-white dark:text-zinc-100">{apt.barberName}</span>
                          <span className={`text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold ${
                            apt.status === 'upcoming' ? 'bg-green-950/40 text-green-400 border border-green-500/25' :
                            apt.status === 'completed' ? 'bg-blue-950/40 text-blue-400 border border-blue-500/25' :
                            'bg-red-950/40 text-red-500 border border-red-500/25'
                          }`}>
                            {apt.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-400 font-mono">
                          {apt.date} at <span className="text-white">{apt.time}</span>
                        </p>
                        <p className="text-[10px] text-zinc-500 truncate max-w-[200px]">
                          {apt.services.map(s => s.name).join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-end gap-3 justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800/40">
                      <div className="text-left sm:text-right font-mono text-xs">
                        <p className="text-zinc-500 uppercase text-[9px] leading-none">Sum Total</p>
                        <p className="font-bold text-amber-400 text-sm mt-1">${apt.totalAmount}</p>
                      </div>

                      {apt.status === 'upcoming' && (
                        <button
                          onClick={() => handleCancelBooking(apt.id)}
                          className="px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-950 border border-red-500/25 text-red-400 text-[10px] uppercase font-mono font-bold flex items-center gap-1"
                          title="Cancel Reservation"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Cancel</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive VIP Loyalty Cards, points redeemers (col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className={`p-5 rounded-2xl border text-left space-y-5 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono border-b border-zinc-850 pb-2 flex items-center gap-1.5 font-bold">
              <Gift className="w-4 h-4 text-amber-400" /> Dynamic VIP Lounge points
            </h3>

            {/* Loyalty points stats panel */}
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 text-center space-y-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-8 h-8 rounded-full bg-amber-400/5 blur-lg" />
              <p className="text-[9px] uppercase tracking-widest text-zinc-500 font-mono">YOUR REMAINING POINTS</p>
              <p className="text-3xl font-serif text-amber-400 font-bold font-serif-luxury">{userPoints} pts</p>
              <p className="text-[9px] text-zinc-400 pt-0.5 leading-relaxed">Book another session to earn 1 pt per $1 spend. Keep moving up!</p>
            </div>

            {/* Point Redeeming Simulator Option */}
            <div className="space-y-3">
              <p className="text-[10px] uppercase font-mono tracking-widest text-zinc-400">Burn Points to claim prize codes</p>
              
              <div className="space-y-2">
                {/* Reward 1 */}
                <div className="p-3 border border-zinc-800 bg-zinc-950/40 rounded-xl flex items-center justify-between gap-2.5 text-xs">
                  <div>
                    <span className="font-bold text-zinc-200">20% Off Session Discount</span>
                    <p className="text-[10px] text-zinc-500">A dedicated token code for checkout</p>
                  </div>
                  <button
                    onClick={() => handleRedeemLoyaltyPoints(100, 'ROYAL20', '20% Off session coupon')}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-mono font-bold text-[10px] uppercase tracking-wider"
                  >
                    100 pts
                  </button>
                </div>

                {/* Reward 2 */}
                <div className="p-3 border border-zinc-800 bg-zinc-950/40 rounded-xl flex items-center justify-between gap-2.5 text-xs">
                  <div>
                    <span className="font-bold text-zinc-200">10% Scalp Treatment Discount</span>
                    <p className="text-[10px] text-zinc-500">Save on facial clay mask treatments</p>
                  </div>
                  <button
                    onClick={() => handleRedeemLoyaltyPoints(50, 'GOLDEN10', '10% treatment session')}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-mono font-bold text-[10px] uppercase tracking-wider"
                  >
                    50 pts
                  </button>
                </div>
              </div>

              {pointsRedeemMessage && (
                <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg text-[10px] font-mono text-amber-400 leading-normal">
                  {pointsRedeemMessage}
                </div>
              )}

              {/* Unlocked vouchers codes section */}
              {unlockedCodes.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  <p className="text-[9px] uppercase tracking-wider font-mono text-zinc-400">Unlocked Coupon Codes Inventory</p>
                  <div className="flex flex-wrap gap-1.5">
                    {unlockedCodes.map((code, idx) => (
                      <span key={idx} className="bg-amber-400/20 text-amber-400 font-mono text-[9px] px-2 py-1 rounded border border-amber-500/20 font-bold uppercase">
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
