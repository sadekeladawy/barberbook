import React, { useState } from 'react';
import { Search, MapPin, Sparkles, Star, TrendingUp, Scissors, ShieldAlert, Award, ArrowUpRight, MessageSquareCode } from 'lucide-react';
import { Barber, Service } from '../types';
import { INITIAL_BARBERS, INITIAL_REVIEWS, ARABIC_TRANSLATIONS } from '../data';

interface HomeProps {
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  theme: 'dark' | 'light';
  setSelectedBarberId: (id: string) => void;
  setSearchFilters: (filters: { query: string; location: string; category: string; maxPrice: number }) => void;
}

export default function Home({
  setRoute,
  lang,
  theme,
  setSelectedBarberId,
  setSearchFilters,
}: HomeProps) {
  const isDark = theme === 'dark';
  
  // Local states for homepage quick search widget
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Local helper translation function
  const t = (key: string) => {
    if (lang === 'ar' && ARABIC_TRANSLATIONS[key]) {
      return ARABIC_TRANSLATIONS[key];
    }
    // Default English Map
    const map: Record<string, string> = {
      'hero_title_gold': 'The Royal Standard',
      'hero_title_rest': 'of Precision Grooming',
      'hero_subtitle': 'Discover and book elite master barbers in your district. Experience hot-razor fades, meticulous beard sculpts, and premium scalp therapies, scheduled in seconds.',
      'book_now': 'Book Now',
      'discover_more': 'Discover Master Barbers',
      'search_barber_placeholder': 'Search by name, specialty, or studio...',
      'where_label': 'Location/City',
      'select_service': 'Select Service Type',
      'how_it_works': 'Our Meticulous Experience',
      'step_1_title': '1. Research Artisans',
      'step_1_desc': 'Browse vetted styling professionals, check previous cut portfolios, and read unedited reviews.',
      'step_2_title': '2. Reserve Your Slot',
      'step_2_desc': 'Select custom services, view operating days, and secure your session on our premium calendar grid.',
      'step_3_title': '3. Recline in Premium Comfort',
      'step_3_desc': 'Receive VIP hot-towel treatment, precise barber styling, luxury beverages, and a sovereign finish.',
      'loyalty_title': 'BarberBook Sovereign Loyalty Program',
      'loyalty_subtitle': 'Earn luxurious point counts with every styling session. Exchange accumulated scores for complimentary shampoo routines, executive shaves, or bespoke facial therapies!',
      'featured_title': 'Distinguished Artists'
    };
    return map[key] || key;
  };

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilters({
      query: searchQuery,
      location: searchLocation,
      category: selectedCategory,
      maxPrice: 100
    });
    setRoute('search');
  };

  const handleSelectBarber = (id: string) => {
    setSelectedBarberId(id);
    setRoute('barber-profile');
  };

  return (
    <div className={`space-y-16 ${isDark ? 'text-zinc-100 velvet-dark' : 'text-zinc-805 bg-zinc-50'}`} id="home-view">
      
      {/* 1. LUXURY HERO SECTIONS WITH ANIMATIONS */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-24 pb-16 px-4 md:px-8 border-b border-zinc-900/10 dark:border-zinc-800" id="hero-banner">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Fading Gold Ambient Halo */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-amber-500/5 blur-[120px]" />
          <div className="absolute bottom-1/3 left-0 w-[450px] h-[250px] rounded-full bg-amber-600/5 blur-[100px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/20 bg-amber-400/5 text-amber-400 text-xs tracking-widest uppercase font-mono">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            Empowered by Gemini AI Tailoring
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight font-serif text-white uppercase leading-none">
            <span className="gold-gradient italic font-serif-luxury font-normal block mb-1">{t('hero_title_gold')}</span>
            <span className={isDark ? 'text-white' : 'text-zinc-900'}>{t('hero_title_rest')}</span>
          </h1>

          <p className={`text-sm sm:text-lg max-w-2xl mx-auto font-light leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            {t('hero_subtitle')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setRoute('search')}
              className="px-8 py-4 rounded-lg bg-amber-400 text-zinc-950 font-bold hover:bg-amber-300 transition-all duration-300 gold-glow shadow-lg flex items-center gap-2 transform active:scale-95"
              id="hero-book-now-btn"
            >
              <Scissors className="w-4 h-4" />
              {t('book_now')}
            </button>
            <button
              onClick={() => setRoute('ai-advisor')}
              className={`px-8 py-4 rounded-lg font-bold border transition-all duration-300 flex items-center gap-2 ${
                isDark ? 'bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800' : 'bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-50'
              }`}
              id="hero-ai-btn"
            >
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              Analyze Hair (AI)
            </button>
          </div>

          {/* 2. REAL-TIME SEARCH WIDGET BANNER */}
          <form 
            onSubmit={handleQuickSearch} 
            className={`max-w-4xl mx-auto mt-12 p-3 rounded-2xl border flex flex-col md:flex-row gap-2.5 shadow-2xl ${
              isDark ? 'bg-zinc-900/80 border-zinc-850 backdrop-blur-md' : 'bg-white border-zinc-200'
            }`}
            id="quick-search-form"
          >
            {/* Input name query */}
            <div className="flex-1 min-w-[200px] flex items-center gap-2 px-3 py-2">
              <Search className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search_barber_placeholder')}
                className="w-full bg-transparent border-none text-sm outline-none focus:ring-0 text-white dark:text-zinc-100 placeholder-zinc-500"
              />
            </div>

            <div className="h-px md:h-10 w-full md:w-px bg-zinc-800" />

            {/* Input Location */}
            <div className="flex-1 min-w-[150px] flex items-center gap-2 px-3 py-2">
              <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <input
                type="text"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                placeholder={t('where_label')}
                className="w-full bg-transparent border-none text-sm outline-none focus:ring-0 text-white dark:text-zinc-100 placeholder-zinc-500"
              />
            </div>

            <div className="h-px md:h-10 w-full md:w-px bg-zinc-800" />

            {/* Select category */}
            <div className="flex-1 min-w-[150px] flex items-center px-3 py-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-transparent border-none text-sm outline-none focus:ring-0 text-zinc-300 dark:text-zinc-100 select-luxury"
              >
                <option value="" className="bg-zinc-900 pr-2">{t('select_service')}</option>
                <option value="haircut" className="bg-zinc-900 text-white">Classic Haircuts</option>
                <option value="shave" className="bg-zinc-900 text-white">Hot Razor Shaves</option>
                <option value="combo" className="bg-zinc-900 text-white">Signature Combos</option>
                <option value="treatment" className="bg-zinc-900 text-white">Scalp & Skin Care</option>
              </select>
            </div>

            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-amber-400 text-zinc-950 font-bold hover:bg-amber-300 transition-colors flex items-center justify-center gap-2 md:w-auto"
            >
              <span>Explore</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>

        </div>
      </section>

      {/* 3. HOW IT WORKS / METICULOUS STEPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center space-y-12" id="how-it-works-section">
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-500">Sophisticated Process</p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">{t('how_it_works')}</h2>
          <div className="w-12 h-1 bg-amber-400 mx-auto rounded" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          {/* Step 1 */}
          <div className={`p-8 rounded-2xl border text-left space-y-4 hover:border-amber-500/20 transition-all ${
            isDark ? 'bg-zinc-900/40 border-zinc-900/60' : 'bg-white border-zinc-200'
          }`}>
            <span className="text-4xl font-serif text-amber-400/25 block font-bold">Ⅰ</span>
            <h3 className="text-lg font-bold text-white dark:text-zinc-100">{t('step_1_title')}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">{t('step_1_desc')}</p>
          </div>

          {/* Step 2 */}
          <div className={`p-8 rounded-2xl border text-left space-y-4 hover:border-amber-500/20 transition-all ${
            isDark ? 'bg-zinc-900/40 border-zinc-900/60' : 'bg-white border-zinc-200'
          }`}>
            <span className="text-4xl font-serif text-amber-400/25 block font-bold">Ⅱ</span>
            <h3 className="text-lg font-bold text-white dark:text-zinc-100">{t('step_2_title')}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">{t('step_2_desc')}</p>
          </div>

          {/* Step 3 */}
          <div className={`p-8 rounded-2xl border text-left space-y-4 hover:border-amber-500/20 transition-all ${
            isDark ? 'bg-zinc-900/40 border-zinc-900/60' : 'bg-white border-zinc-200'
          }`}>
            <span className="text-4xl font-serif text-amber-400/25 block font-bold">Ⅲ</span>
            <h3 className="text-lg font-bold text-white dark:text-zinc-100">{t('step_3_title')}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">{t('step_3_desc')}</p>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PREMIUM BARBERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-12" id="featured-barbers-section">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-2 text-center sm:text-left">
            <p className="text-xs font-mono uppercase tracking-widest text-amber-500">Meticulous Hand-Selected Artisans</p>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">{t('featured_title')}</h2>
          </div>
          <button 
            onClick={() => setRoute('search')}
            className={`text-xs uppercase font-mono font-bold tracking-widest text-amber-400 hover:text-amber-300 flex items-center gap-1.5 border border-amber-500/25 px-4 py-2 rounded-xl bg-amber-400/5 hover:bg-amber-400/10 transition-colors`}
          >
            {t('discover_more')} <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {INITIAL_BARBERS.map((barber) => (
            <div
              key={barber.id}
              onClick={() => handleSelectBarber(barber.id)}
              className={`group cursor-pointer rounded-2xl border text-left overflow-hidden hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 shadow-xl ${
                isDark ? 'bg-zinc-900/50 border-zinc-850/80' : 'bg-white border-zinc-200/80'
              }`}
              id={`featured-barber-${barber.id}`}
            >
              {/* Profile Crop Cover */}
              <div className="relative aspect-square overflow-hidden bg-zinc-950">
                <img
                  src={barber.avatar}
                  alt={barber.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {barber.isVerified && (
                  <span className="absolute top-3 left-3 bg-zinc-950/90 border border-amber-500/30 text-amber-400 text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full font-mono flex items-center gap-1">
                    <Award className="w-3 h-3 text-amber-400" />
                    Verified Partner
                  </span>
                )}
              </div>

              {/* Bio details summaries */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-serif font-bold text-white group-hover:text-amber-400 transition-colors truncate">{barber.name}</h3>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                    {barber.rating}
                  </div>
                </div>

                <p className="text-xs text-amber-500/80 uppercase tracking-wider font-medium font-serif leading-none">{barber.title}</p>
                <p className="text-xs text-zinc-400 line-clamp-2 pr-1">{barber.bio}</p>

                <div className="border-t border-zinc-800/40 dark:border-zinc-800 pt-3 flex items-center justify-between text-[11px] text-zinc-500">
                  <span className="truncate max-w-[160px] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-500 flex-shrink-0" />
                    {barber.location.split(',')[0]}
                  </span>
                  <span className="text-amber-400 hover:underline flex items-center gap-0.5">
                    Book Slot
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LOYALTY CARD TEASER SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" id="loyalty-teaser-section">
        <div className={`p-8 md:p-12 rounded-3xl border relative overflow-hidden ${
          isDark ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800' : 'bg-gradient-to-br from-zinc-900 to-black border-zinc-800'
        }`}>
          {/* Subtle vectors */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/5 blur-3xl rounded-full" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center relative z-10 text-left">
            <div className="md:col-span-3 space-y-4">
              <span className="text-xs uppercase font-mono tracking-widest text-amber-400">Exclusive VIP Scheme</span>
              <h2 className="text-2xl md:text-4xl font-serif text-white font-bold leading-tight">
                {t('loyalty_title')}
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                {t('loyalty_subtitle')}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-amber-500/20 bg-amber-500/5 flex items-center justify-center font-serif text-amber-400 text-xs">10</div>
                  <span className="text-xs text-zinc-300">Points saved per Dollar spend</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-amber-500/20 bg-amber-500/5 flex items-center justify-center font-serif text-amber-400 text-xs">3</div>
                  <span className="text-xs text-zinc-300">Incremental benefit levels</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 flex justify-center md:justify-end">
              {/* Virtual Membership Loyalty Card representation */}
              <div className="w-72 h-44 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 text-zinc-950 p-5 flex flex-col justify-between shadow-2xl relative select-none transform hover:rotate-2 transition-transform duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl filter opacity-40 pointer-events-none" />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-black tracking-widest uppercase text-zinc-950/85">SOVEREIGN PATRON</span>
                  <Scissors className="w-5 h-5 text-zinc-950" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-zinc-950/70 font-mono">Member Name</p>
                  <p className="font-serif font-bold text-base leading-tight">Alexander Mercer</p>
                </div>
                <div className="flex items-end justify-between font-mono">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-zinc-950/70">Points Saved</p>
                    <p className="font-bold text-sm">340 Points</p>
                  </div>
                  <div className="text-[9px] text-zinc-950/70 text-right">
                    <span>LEVEL 2 ARTISAN</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS CAROUSEL SLIDERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-12" id="reviews-section">
        <div className="text-center space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-500">Unfiltered Verifications</p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">Endorsements From Distinguished Men</h2>
          <div className="w-12 h-1 bg-amber-400 mx-auto rounded" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {INITIAL_REVIEWS.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className={`p-6 rounded-2xl border text-left flex flex-col justify-between space-y-4 shadow-lg ${
                isDark ? 'bg-zinc-900/35 border-zinc-900' : 'bg-white border-zinc-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-amber-400" />
                  ))}
                </div>
                <p className="text-xs italic leading-relaxed text-zinc-300 font-light font-serif">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/20 dark:border-zinc-800">
                <div className="w-9 h-9 rounded-full bg-zinc-850 overflow-hidden">
                  <img
                    src={review.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80'}
                    alt={review.customerName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white dark:text-zinc-100">{review.customerName}</h4>
                  <p className="text-[10px] text-zinc-500">Loyal Patron Since 2024</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. APP DOWNLOAD / INTEGRATIONS AD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="download-app-section">
        <div className={`p-8 md:p-12 rounded-3xl border flex flex-col md:flex-row items-center justify-between gap-8 ${
          isDark ? 'bg-zinc-950 border-zinc-900' : 'bg-zinc-100 border-zinc-200'
        }`}>
          <div className="max-w-xl text-left space-y-4">
            <span className="text-xs uppercase font-mono tracking-widest text-amber-400">Mobile Grooming Concierge</span>
            <h2 className="text-2xl md:text-4xl font-serif text-white font-bold">BarberBook Mobile App Coming Soon</h2>
            <p className="text-xs leading-relaxed text-zinc-400">
              We're currently packaging our luxury scheduling systems into a specialized, responsive iOS and Android application. Features custom Push reminders, NFC pass membership tracking, dynamic live waitlists, and interactive haircut scanning tools.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[10px] font-mono uppercase bg-amber-400/10 border border-amber-500/20 text-amber-400 px-3 py-1.5 rounded-lg font-bold">Apple AppStore</span>
              <span className="text-[10px] font-mono uppercase bg-amber-400/10 border border-amber-500/20 text-amber-400 px-3 py-1.5 rounded-lg font-bold">Google PlayStore</span>
            </div>
          </div>

          <div className={`p-6 border border-zinc-800 rounded-2xl max-w-sm flex flex-col items-center justify-center text-center space-y-4 ${
            isDark ? 'bg-zinc-900/60' : 'bg-white'
          }`}>
            <MessageSquareCode className="w-10 h-10 text-amber-400 animate-bounce" />
            <p className="text-xs font-bold text-white dark:text-zinc-100 font-mono uppercase tracking-widest">Early access scanner</p>
            <p className="text-[11px] text-zinc-400">Have a smartphone? Scan our AI portal to test custom haircut consulting recommendations from anywhere.</p>
            <div className="w-32 h-32 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center p-2">
              {/* Virtual stylized QR Code matrix utilizing simple divs */}
              <div className="grid grid-cols-4 gap-1 w-full h-full opacity-70">
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-zinc-900 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-zinc-900 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-zinc-900 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-zinc-900 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-zinc-900 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
                <div className="bg-zinc-900 rounded-sm" />
                <div className="bg-amber-400 rounded-sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
