import React, { useState } from 'react';
import { Calendar, Clock, User, CreditCard, CheckCircle, Percent, Printer, Star, ShieldCheck, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { Service, Barber, Appointment } from '../types';
import { INITIAL_BARBERS, INITIAL_SERVICES } from '../data';

interface BookingFlowProps {
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  theme: 'dark' | 'light';
  selectedServices: Service[];
  barberId: string;
  themeMode: string;
  currentUser: { name: string; email: string; phone?: string; role: string };
  addNewAppointmentLocally: (apt: Appointment) => void;
}

export default function BookingFlow({
  setRoute,
  lang,
  theme,
  selectedServices,
  barberId,
  currentUser,
  addNewAppointmentLocally,
}: BookingFlowProps) {
  const isDark = theme === 'dark';

  // Find target barber details
  const barber = INITIAL_BARBERS.find(b => b.id === barberId) || INITIAL_BARBERS[0];

  // Local state flow steps: 1 = Date/Time selection, 2 = Contact/Promo info, 3 = Stripe payment, 4 = Success invoice
  const [activeStep, setActiveStep] = useState(1);

  // Booking selections
  const [bookingDate, setBookingDate] = useState('2026-06-08');
  const [bookingTime, setBookingTime] = useState('11:00');
  
  // Contacts credentials
  const [clientName, setClientName] = useState(currentUser.name || 'Alex Mercer');
  const [clientEmail, setClientEmail] = useState(currentUser.email || 'alex@mercer.com');
  const [clientPhone, setClientPhone] = useState(currentUser.phone || '+1 (555) 349-2311');
  const [clientNotes, setClientNotes] = useState('');

  // Promos & discounts logic
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');

  // Payments layout state
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'cash'>('stripe');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('389');
  const [stripeProcessing, setStripeProcessing] = useState(false);
  const [cardError, setCardError] = useState('');

  // Invoice output reference
  const [issuedInvoice, setIssuedInvoice] = useState<Appointment | null>(null);

  // Simulated push alerts state
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);
  const [notificationText, setNotificationText] = useState('');

  // Static items mapping
  const availableSlots = ['09:00', '10:00', '11:00', '13:00', '14:30', '15:30', '17:00'];
  const upcomingDates = ['2026-06-08', '2026-06-09', '2026-06-10', '2026-06-11', '2026-06-12', '2026-06-13'];

  const computeSubtotal = () => {
    const list = selectedServices.length > 0 ? selectedServices : [INITIAL_SERVICES[0]];
    return list.reduce((sum, s) => sum + s.price, 0);
  };

  const computeFinalTotal = () => {
    const sub = computeSubtotal();
    return sub - (sub * (discountPercent / 100));
  };

  const triggerMockNotification = (text: string) => {
    setNotificationText(text);
    setShowNotificationPopup(true);
    setTimeout(() => setShowNotificationPopup(false), 5500);
  };

  const handleApplyPromo = () => {
    setPromoError('');
    if (promoCode.trim().toUpperCase() === 'ROYAL20') {
      setDiscountPercent(20);
      setAppliedPromo('ROYAL20');
      triggerMockNotification('🎉 Promo code ROYAL20 applied successfully! 20% discount reflected on-screen.');
    } else if (promoCode.trim().toUpperCase() === 'GOLDEN10') {
      setDiscountPercent(10);
      setAppliedPromo('GOLDEN10');
      triggerMockNotification('🎉 Promo code GOLDEN10 applied successfully! 10% discount reflected.');
    } else {
      setPromoError('Invalid promo code. Try using "ROYAL20" or "GOLDEN10".');
    }
  };

  const handleCreateAppointmentRecord = async (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentMethod === 'stripe') {
      const cleanNum = cardNumber.replace(/\s+/g, '');
      if (cleanNum.length < 16) {
        setCardError('Stripe Error: Card number must consist of 16 digits.');
        return;
      }
      if (cardCvv.length < 3) {
        setCardError('Stripe Error: CVV code must consist of 3 digits.');
        return;
      }
      setStripeProcessing(true);
      setCardError('');
      // Delay to simulate Stripe payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStripeProcessing(false);
    }

    const payload = {
      barberId: barber.id,
      barberName: barber.name,
      barberAvatar: barber.avatar,
      customerId: 'u1',
      customerName: clientName,
      customerEmail: clientEmail,
      customerPhone: clientPhone,
      date: bookingDate,
      time: bookingTime,
      services: selectedServices.length > 0 ? selectedServices : [INITIAL_SERVICES[0]],
      totalAmount: computeSubtotal(),
      paymentMethod,
      promoCodeUsed: appliedPromo || undefined,
      discountPercent: discountPercent || undefined
    };

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        const appointmentData: Appointment = await res.json();
        setIssuedInvoice(appointmentData);
        addNewAppointmentLocally(appointmentData);
        setActiveStep(4);
        
        // Immediate simulated email trigger alerts
        triggerMockNotification(`📧 Booking Confirmed! SMS text reminders and digital invoice dispatched to: ${clientEmail}`);
      } else {
        alert('Server synchronized booking error. Please write valid form segments.');
      }
    } catch (err) {
      console.error(err);
      // Fallback local persistence if server is loading
      const localFallback: Appointment = {
        id: `apt-${Math.floor(100000 + Math.random() * 900000)}`,
        barberId: barber.id,
        barberName: barber.name,
        barberAvatar: barber.avatar,
        customerId: 'u1',
        customerName: clientName,
        customerEmail: clientEmail,
        customerPhone: clientPhone,
        date: bookingDate,
        time: bookingTime,
        services: selectedServices.length > 0 ? selectedServices : [INITIAL_SERVICES[0]],
        totalAmount: computeFinalTotal(),
        paymentMethod,
        paymentStatus: paymentMethod === 'stripe' ? 'paid' : 'pending',
        status: 'upcoming',
        pointsEarned: Math.round(computeFinalTotal()),
        createdAt: new Date().toISOString()
      };
      setIssuedInvoice(localFallback);
      addNewAppointmentLocally(localFallback);
      setActiveStep(4);
      triggerMockNotification(`📧 Reservation Secured offline. Emailed invoice dispatch logged.`);
    }
  };

  return (
    <div className={`max-w-4xl mx-auto px-4 py-8 relative ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`} id="booking-wizard">
      
      {/* MOCK PUSH ALERTS TOAST POPOUT */}
      {showNotificationPopup && (
        <div className="fixed top-24 right-4 z-50 p-4 rounded-xl border border-amber-500/30 bg-zinc-950 text-zinc-100 shadow-2xl max-w-sm flex items-start gap-3 gold-glow animate-bounce" id="toast-wrapper">
          <ShieldCheck className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400 font-mono">SYSTEM DISPATCH REPORT</p>
            <p className="text-[11px] leading-relaxed mt-1 text-zinc-200">{notificationText}</p>
          </div>
        </div>
      )}

      {/* Progress horizontal steps trackers (Only show if not completed) */}
      {activeStep < 4 && (
        <div className="mb-10" id="booking-tracker-steps">
          <div className="flex items-center justify-between max-w-xl mx-auto">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold leading-none border ${
                activeStep >= 1 ? 'bg-amber-400/20 text-amber-400 border-amber-500' : 'bg-zinc-800 border-zinc-700 text-zinc-500'
              }`}>
                1
              </div>
              <span className="text-[9px] uppercase tracking-wider font-mono text-zinc-400 mt-2">DATES & TILES</span>
            </div>
            
            <div className="flex-1 h-px bg-zinc-800 mx-2 -translate-y-3" />

            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold leading-none border ${
                activeStep >= 2 ? 'bg-amber-400/20 text-amber-400 border-amber-500' : 'bg-zinc-800 border-zinc-700 text-zinc-500'
              }`}>
                2
              </div>
              <span className="text-[9px] uppercase tracking-wider font-mono text-zinc-400 mt-2">CLIENT DETAILS</span>
            </div>

            <div className="flex-1 h-px bg-zinc-800 mx-2 -translate-y-3" />

            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold leading-none border ${
                activeStep >= 3 ? 'bg-amber-400/20 text-amber-400 border-amber-500' : 'bg-zinc-800 border-zinc-700 text-zinc-500'
              }`}>
                3
              </div>
              <span className="text-[9px] uppercase tracking-wider font-mono text-zinc-400 mt-2">METRIC PAY</span>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: ACTIVE STEP PANEL (col-span-8) */}
        <div className="lg:col-span-8">
          
          {/* STEP 1: DATE & TIMESLOTS */}
          {activeStep === 1 && (
            <div className={`p-6 rounded-2xl border text-left space-y-6 ${
              isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
            }`}>
              <h2 className="text-xl font-serif text-white dark:text-zinc-100 font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-500" />
                Select Appointment Date & Time
              </h2>

              {/* Grid dates */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Available Scheduled Dates</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {upcomingDates.map((d) => {
                    const parsed = new Date(d);
                    const isSelected = bookingDate === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setBookingDate(d)}
                        className={`p-2.5 rounded-xl border text-center flex flex-col justify-center select-none transition-all ${
                          isSelected 
                            ? 'border-amber-400 bg-amber-400/10 text-amber-400 font-bold' 
                            : isDark ? 'border-zinc-800 bg-zinc-950/60 text-zinc-300' : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                        }`}
                      >
                        <span className="text-[9px] uppercase font-mono text-amber-500/80 tracking-wider">
                          {parsed.toLocaleDateString('en-US', { weekday: 'short' })}
                        </span>
                        <span className="text-sm font-bold font-mono mt-0.5">{parsed.getDate()}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Grid slots */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Available Hour Slots</label>
                <div className="grid grid-cols-4 gap-2">
                  {availableSlots.map((slot) => {
                    const isSelected = bookingTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setBookingTime(slot)}
                        className={`p-3 rounded-xl border text-center font-mono text-xs transition-all ${
                          isSelected 
                            ? 'border-amber-400 bg-amber-400/10 text-amber-400 font-bold' 
                            : isDark ? 'border-zinc-800 bg-zinc-950/60 text-zinc-300' : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                        }`}
                      >
                        <Clock className="w-3 h-3 text-amber-500 inline mr-1 -translate-y-0.5" />
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom CTAs */}
              <div className="flex justify-end pt-4 border-t border-zinc-800/40">
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="px-6 py-3 rounded-xl bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 hover:bg-amber-300 transition-colors"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: CONTEXTS AND PROMO WRAPPERS */}
          {activeStep === 2 && (
            <div className={`p-6 rounded-2xl border text-left space-y-6 ${
              isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
            }`}>
              <h2 className="text-xl font-serif text-white dark:text-zinc-100 font-bold flex items-center gap-2">
                <User className="w-5 h-5 text-amber-500" />
                Provide Personal Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className={`w-full p-3 rounded-xl text-xs border outline-none ${
                      isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-100 focus:border-amber-500/50' : 'bg-zinc-50 border-zinc-200 text-zinc-850'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Email Address</label>
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className={`w-full p-3 rounded-xl text-xs border outline-none ${
                      isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-100 focus:border-amber-500/50' : 'bg-zinc-50 border-zinc-200 text-zinc-850'
                    }`}
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Phone Coordinates</label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className={`w-full p-3 rounded-xl text-xs border outline-none ${
                      isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-100 focus:border-amber-500/50' : 'bg-zinc-50 border-zinc-200 text-zinc-850'
                    }`}
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Grooming Considerations / Notes</label>
                  <textarea
                    rows={2}
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                    placeholder="E.g., I have sharp cowlicks; prefer keeping more crown styling density."
                    className={`w-full p-3 rounded-xl text-xs border outline-none resize-none ${
                      isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-100 focus:border-amber-500/50' : 'bg-zinc-50 border-zinc-200 text-zinc-850'
                    }`}
                  />
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="flex justify-between items-center pt-4 border-t border-zinc-800/40">
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="text-xs uppercase font-mono tracking-wider text-zinc-405 hover:text-amber-400 flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep(3)}
                  className="px-6 py-3 rounded-xl bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 hover:bg-amber-300 transition-colors"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: MOCK STRIPE TRANSACTION */}
          {activeStep === 3 && (
            <div className={`p-6 rounded-2xl border text-left space-y-6 ${
              isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
            }`}>
              <h2 className="text-xl font-serif text-white dark:text-zinc-100 font-bold flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-amber-500" />
                Secure Payments Settlement
              </h2>

              {/* Tab payment style */}
              <div className="grid grid-cols-2 gap-2 border p-1 rounded-xl bg-zinc-950 border-zinc-850">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('stripe')}
                  className={`py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 ${
                    paymentMethod === 'stripe' ? 'bg-amber-400/10 text-amber-400 border border-amber-500/20' : 'text-zinc-400'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  Stripe Online
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 ${
                    paymentMethod === 'cash' ? 'bg-amber-400/10 text-amber-400 border border-amber-500/20' : 'text-zinc-400'
                  }`}
                >
                  <Printer className="w-4 h-4" />
                  In-Shop Cash
                </button>
              </div>

              {/* Card inputs conditional on Stripe */}
              {paymentMethod === 'stripe' ? (
                <div className="space-y-3.5 p-4 rounded-xl bg-zinc-950 border border-zinc-850">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-wider text-zinc-500 uppercase">STRIPE SECURITY PLATFORM</span>
                    <ShieldCheck className="w-5 h-5 text-green-500" />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-mono text-zinc-400">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white p-3 rounded-lg outline-none font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-mono text-zinc-400">Expiration</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white p-3 rounded-lg outline-none font-mono text-center"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-mono text-zinc-400">CVV Security</label>
                      <input
                        type="text"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white p-3 rounded-lg outline-none font-mono text-center"
                      />
                    </div>
                  </div>

                  {cardError && (
                    <p className="text-[10px] text-red-500 font-mono italic leading-none">{cardError}</p>
                  )}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-400/5 border border-amber-500/10 text-xs text-zinc-300 leading-relaxed text-left">
                  <p>✦ Cash payment selected. Total sum of <span className="text-amber-400 font-bold">${computeFinalTotal()}</span> is to be paid directly to master barber <span className="text-amber-400 font-bold">{barber.name}</span> in-salon after styling completing. No upfront secure locks required.</p>
                </div>
              )}

              {/* Bottom controller */}
              <div className="flex justify-between items-center pt-4 border-t border-zinc-800/40">
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="text-xs uppercase font-mono tracking-wider text-zinc-405 hover:text-amber-400 flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={handleCreateAppointmentRecord}
                  disabled={stripeProcessing}
                  className="px-8 py-3.5 rounded-xl bg-green-500 hover:bg-green-400 text-zinc-905 font-bold text-xs uppercase tracking-widest flex items-center gap-2 transform active:scale-95 transition-all text-white"
                >
                  <CheckCircle className="w-4 h-4 text-white" />
                  <span>{stripeProcessing ? 'Settling Payment...' : 'Secure Reservation Now'}</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS INVOICE OUTPUT TICKET (Beautiful print layout) */}
          {activeStep === 4 && issuedInvoice && (
            <div className={`p-6 rounded-2xl border text-center space-y-6 ${
              isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
            }`} id="invoice-success-panel">
              
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/20">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-serif text-white dark:text-zinc-100 font-bold font-serif-luxury">Reservation Confirmed!</h2>
                <p className="text-xs text-zinc-400">A security lock has been successfully secured. Present this invoice receipt at the reception.</p>
              </div>

              {/* Visual Ticket Receipt */}
              <div className="p-6 border-2 border-dashed border-zinc-800 bg-zinc-950 rounded-2xl text-left space-y-4 font-mono text-xs text-zinc-300 relative overflow-hidden" id="print-ticket">
                <div className="absolute top-0 right-0 w-16 h-16 bg-amber-400/10 rounded-full blur-xl filter opacity-40 pointer-events-none" />
                
                <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
                  <div>
                    <span className="text-amber-400 font-bold tracking-widest text-sm font-serif-luxury">BARBERBOOK INVOICE</span>
                    <p className="text-[9px] text-zinc-500 mt-1">UUID: {issuedInvoice.id}</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-amber-400/10 text-amber-500 text-[9px] px-2 py-0.5 rounded uppercase font-bold tracking-wider">UPCOMING TRANSACTION</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-[11px] leading-relaxed">
                  <div>
                    <p className="text-zinc-500 uppercase text-[9px]">Grooming Specialist</p>
                    <p className="font-bold text-white">{issuedInvoice.barberName}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 uppercase text-[9px]">Customer Name</p>
                    <p className="font-bold text-white">{issuedInvoice.customerName}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 uppercase text-[9px]">Date & Time Slot</p>
                    <p className="font-bold text-white">{issuedInvoice.date} at {issuedInvoice.time}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 uppercase text-[9px]">Payment Method</p>
                    <p className="font-bold text-white capitalize">{issuedInvoice.paymentMethod} ({issuedInvoice.paymentStatus})</p>
                  </div>
                </div>

                {/* Services list table */}
                <div className="border-t border-b border-zinc-850 py-3 space-y-2">
                  <p className="text-zinc-500 uppercase text-[9px] tracking-wider mb-2">Itemized Services</p>
                  {issuedInvoice.services.map((item, id) => (
                    <div key={id} className="flex justify-between font-mono text-[10px]">
                      <span>✦ {item.name}</span>
                      <span className="text-white">${item.price}</span>
                    </div>
                  ))}
                </div>

                {/* Coupon discount alerts inside invoice if used */}
                {issuedInvoice.promoCodeUsed && (
                  <div className="flex justify-between font-mono text-[10px] text-amber-500">
                    <span>Applied Coupon Code ({issuedInvoice.promoCodeUsed})</span>
                    <span>-${issuedInvoice.discountApplied?.toFixed(2)}</span>
                  </div>
                )}

                {/* Final Bill price sum */}
                <div className="flex justify-between items-center text-sm font-bold pt-1">
                  <span className="text-zinc-400 font-serif font-serif-luxury uppercase tracking-widest text-xs">Total Bill Settlement</span>
                  <span className="text-amber-400 font-serif font-serif-luxury text-base font-black">${issuedInvoice.totalAmount}</span>
                </div>

                {/* Total points award notes */}
                <div className="p-2.5 rounded bg-amber-400/5 text-[9px] text-amber-400 border border-amber-500/10 flex items-center gap-1.5 leading-none">
                  <Percent className="w-3.5 h-3.5 text-amber-400" />
                  <span>Sovereign loyalty points accumulated by this visit: +{issuedInvoice.pointsEarned} Points.</span>
                </div>
              </div>

              {/* Actions row */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-6 py-3 rounded-xl border border-zinc-800 hover:bg-zinc-800 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4 text-amber-500" />
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRoute('customer-dashboard')}
                  className="px-6 py-3 rounded-xl bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-widest hover:bg-amber-300 transition-colors"
                >
                  Go To Customer Dashboard
                </button>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN: BOOKING SUMMARY PROFILE TEASER (col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className={`p-5 rounded-2xl border text-left space-y-4 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono border-b border-zinc-850 pb-2">Session Details</h3>
            
            {/* Barber Teaser Card */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-950 border border-amber-500/20">
                <img src={barber.avatar} alt={barber.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-0.5 text-left">
                <p className="font-serif font-bold text-xs text-white">{barber.name}</p>
                <p className="text-[10px] text-amber-500 font-mono uppercase tracking-wider">{barber.title}</p>
              </div>
            </div>

            {/* List selected services */}
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Sovereign Menu</p>
              {(selectedServices.length > 0 ? selectedServices : [INITIAL_SERVICES[0]]).map((sel) => (
                <div key={sel.id} className="flex justify-between items-center text-xs">
                  <span className="text-zinc-300 truncate max-w-[150px]">{sel.name}</span>
                  <span className="text-amber-400 font-bold">${sel.price.toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Sum elements */}
            <div className="border-t border-zinc-800 pt-3 space-y-3.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span>Subtotal</span>
                <span>${computeSubtotal().toFixed(2)}</span>
              </div>

              {/* Promo input inline */}
              {activeStep < 4 && (
                <div className="space-y-2">
                  <p className="text-[8px] uppercase tracking-wider font-mono text-zinc-400">Coupon Code</p>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="E.g. ROYAL20"
                      className={`flex-1 p-2 border rounded-lg text-xs outline-none uppercase font-mono text-center ${
                        isDark ? 'bg-zinc-955 border-zinc-805 text-white' : 'bg-zinc-100 border-zinc-300 text-zinc-800'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-3.5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-400 font-bold border border-zinc-700 font-mono text-xs"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[9px] text-red-500 font-mono italic leading-none">{promoError}</p>
                  )}
                  {appliedPromo && (
                    <p className="text-[9px] text-green-500 font-mono font-bold leading-none">✦ Code {appliedPromo} Applied: {discountPercent}% Off!</p>
                  )}
                </div>
              )}

              {/* Final calculation tag */}
              <div className="flex justify-between items-center text-xs pt-1">
                <span className="font-serif font-serif-luxury font-bold text-zinc-300">Total Calculation</span>
                <span className="text-amber-400 font-serif font-serif-luxury text-base font-black">${computeFinalTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
