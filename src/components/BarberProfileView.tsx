import React, { useState } from 'react';
import { Sparkles, Star, MapPin, Calendar, Clock, ArrowLeft, CheckCircle, MessageCircle, AlertCircle, Eye } from 'lucide-react';
import { Barber, Service } from '../types';
import { INITIAL_BARBERS, INITIAL_REVIEWS } from '../data';

interface BarberProfileViewProps {
  barberId: string;
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  theme: 'dark' | 'light';
  setSelectedServices: (services: Service[]) => void;
  themeMode: string;
}

export default function BarberProfileView({
  barberId,
  setRoute,
  lang,
  theme,
  setSelectedServices,
}: BarberProfileViewProps) {
  const isDark = theme === 'dark';

  // Retrieve matching barber
  const barber = INITIAL_BARBERS.find(b => b.id === barberId) || INITIAL_BARBERS[0];

  // Map reviews for this specific barber
  const reviews = INITIAL_REVIEWS.filter(r => r.barberId === barber.id);

  // Maintain active selections of services
  const [selectedList, setSelectedList] = useState<Service[]>([]);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const toggleServiceSelected = (service: Service) => {
    if (selectedList.some(s => s.id === service.id)) {
      setSelectedList(selectedList.filter(s => s.id !== service.id));
    } else {
      setSelectedList([...selectedList, service]);
    }
  };

  const handleProceedToBooking = () => {
    setSelectedServices(selectedList);
    setRoute('book-appointment');
  };

  const computeTotalPrice = () => {
    return selectedList.reduce((sum, s) => sum + s.price, 0);
  };

  const computeTotalDuration = () => {
    return selectedList.reduce((sum, s) => sum + s.duration, 0);
  };

  return (
    <div className={`max-w-6xl mx-auto px-4 py-8 ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`} id="barber-profile-view">
      
      {/* Back button */}
      <div className="mb-6">
        <button
          onClick={() => setRoute('search')}
          className="flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-zinc-400 hover:text-amber-400 font-bold"
        >
          <ArrowLeft className="w-4 h-4 text-amber-500" />
          Back to Listings
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Portfolios, Bio, Specialties, and Reviews (col-span-8) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Header Showcase Hero */}
          <div className={`p-6 rounded-2xl border text-left flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="w-24 h-24 rounded-full overflow-hidden bg-zinc-950 flex-shrink-0 border-2 border-amber-500/20">
              <img
                src={barber.avatar}
                alt={barber.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h1 className="text-2xl sm:text-3xl font-serif text-white dark:text-zinc-100 font-bold">{barber.name}</h1>
                <div className="flex items-center justify-center gap-1 text-amber-400 text-sm font-bold">
                  <Star className="w-4 h-4 fill-current text-amber-400" />
                  <span>{barber.rating}</span>
                  <span className="text-zinc-500 text-xs">({barber.reviewsCount} reviews)</span>
                </div>
              </div>

              <p className="text-sm text-amber-500 font-serif font-semibold">{barber.title}</p>
              
              <p className="text-xs text-zinc-400 flex items-center justify-center sm:justify-start gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                {barber.location}
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1.5">
                <span className="text-[10px] uppercase font-mono px-2.5 py-1 rounded bg-amber-400/10 border border-amber-500/20 text-amber-400 flex items-center gap-1 font-bold">
                  <CheckCircle className="w-3 h-3" />
                  Verified Master
                </span>
                <span className="text-[10px] uppercase font-mono px-2.5 py-1 rounded bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                  Luxury Grade
                </span>
              </div>
            </div>
          </div>

          {/* BIO DESCRIPTION */}
          <div className="text-left space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400 font-mono">Artisanal Biography</h3>
            <p className="text-sm text-zinc-300 leading-relaxed font-light">{barber.bio}</p>
          </div>

          {/* PORTFOLIO GALLERY */}
          <div className="text-left space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400 font-mono">PORTFOLIO & FINISHED WORK</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {barber.gallery.map((img, id) => (
                <div
                  key={id}
                  onClick={() => setZoomedImage(img)}
                  className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group bg-zinc-950 border border-zinc-800/85"
                >
                  <img
                    src={img}
                    alt="Haircut portfolio slot"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye className="w-5 h-5 text-amber-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* REVIEWS GRID */}
          <div className="text-left space-y-4 pt-4 border-t border-zinc-800/40">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400 font-mono">Unfiltered Customer Endorsements</h3>
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r.id} className={`p-5 rounded-2xl border ${isDark ? 'bg-zinc-900/40 border-zinc-900' : 'bg-white border-zinc-200'}`}>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 overflow-hidden">
                        <img
                          src={r.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80'}
                          alt={r.customerName}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white dark:text-zinc-100">{r.customerName}</h4>
                        <p className="text-[10px] text-zinc-500">{r.date}</p>
                      </div>
                    </div>

                    <div className="flex gap-0.5">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs italic text-zinc-300 font-serif leading-relaxed">"{r.text}"</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Service Selections, Hours, and quick actions (col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* SERVICES PRICING SELECTION */}
          <div className={`p-5 rounded-2xl border text-left space-y-4 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono border-b border-zinc-805/40 pb-2">Menu & Select Services</h3>
            
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {barber.services.map((service) => {
                const isSelected = selectedList.some(s => s.id === service.id);
                return (
                  <div
                    key={service.id}
                    onClick={() => toggleServiceSelected(service)}
                    className={`p-3 rounded-xl border cursor-pointer select-none transition-all flex items-start gap-3 hover:border-amber-500/25 ${
                      isSelected 
                        ? 'border-amber-500/50 bg-amber-400/[0.04]' 
                        : isDark ? 'border-zinc-800 bg-zinc-950/50' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}} // toggled on container tap
                      className="rounded border-zinc-800 text-amber-500 focus:ring-amber-500 bg-zinc-950 mt-0.5 flex-shrink-0"
                    />
                    <div className="flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-1.5 font-bold text-xs">
                        <span className="text-zinc-200 dark:text-zinc-100 truncate max-w-[150px]">{service.name}</span>
                        <span className="text-amber-400 flex-shrink-0">${service.price}</span>
                      </div>
                      <p className="text-[10px] text-zinc-500 font-mono">{service.duration} mins</p>
                      <p className="text-[10px] text-zinc-400 line-clamp-2 leading-relaxed pt-1">{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sum metrics and actions */}
            <div className="border-t border-zinc-800 pt-3 space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <p className="text-zinc-500">Selected ({selectedList.length})</p>
                  <p className="text-zinc-300 font-mono">{computeTotalDuration()} Minutes Total</p>
                </div>
                <div className="text-right">
                  <p className="text-zinc-500">Bill Total</p>
                  <p className="text-base font-bold text-amber-400 font-serif font-serif-luxury">${computeTotalPrice()}</p>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2">
                <button
                  onClick={() => setRoute('chat-drawer')}
                  className={`col-span-1 p-3 rounded-xl border font-bold flex items-center justify-center ${
                    isDark ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-300' : 'border-zinc-300 hover:bg-zinc-100 text-zinc-700'
                  }`}
                  title="Live chat with this barber"
                >
                  <MessageCircle className="w-4 h-4 text-amber-500" />
                </button>
                <button
                  onClick={handleProceedToBooking}
                  disabled={selectedList.length === 0}
                  className={`col-span-4 p-3.5 rounded-xl font-bold text-xs uppercase tracking-widest text-zinc-950 flex items-center justify-center gap-2 transform active:scale-95 transition-transform ${
                    selectedList.length === 0 
                      ? 'bg-zinc-800 border-zinc-700 text-zinc-500 cursor-not-allowed' 
                      : 'bg-amber-400 hover:bg-amber-300'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Proceed To Booking
                </button>
              </div>

              {selectedList.length === 0 && (
                <div className="p-2.5 rounded-lg bg-amber-400/5 border border-amber-500/10 flex items-start gap-2 text-[10px] text-zinc-400">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p>Tick checkboxes in menu above to select which services (e.g. shaving, treatment) you wish to proceed to book.</p>
                </div>
              )}
            </div>
          </div>

          {/* DYNAMIC SHEDULE WORKING HOURS */}
          <div className={`p-5 rounded-2xl border text-left space-y-4.5 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono border-b border-zinc-805/40 pb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-500" /> Working Schedule shifts
            </h3>
            
            <div className="space-y-2 text-xs">
              {barber.schedule.map((shift, idx) => (
                <div key={idx} className="flex justify-between items-center py-1 border-b border-zinc-800/15 last:border-none">
                  <span className="text-zinc-400 font-mono">{shift.day}</span>
                  {shift.isWorking ? (
                    <span className="text-zinc-200 font-mono">{shift.start} - {shift.end}</span>
                  ) : (
                    <span className="text-amber-500/50 uppercase font-mono tracking-wide text-[10px]">Rest Day</span>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* FULL-SCREEN IMAGE LIGHTBOX DRAWER */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="max-w-4xl max-h-[85vh] rounded-xl overflow-hidden border border-zinc-800">
            <img src={zoomedImage} alt="Enlarged cut detail" className="max-w-full max-h-screen object-contain" referrerPolicy="no-referrer" />
          </div>
        </div>
      )}

    </div>
  );
}
