import React, { useState, useMemo } from 'react';
import { Search, MapPin, Star, DollarSign, Award, SlidersHorizontal, Map, Eye, Calendar, Grid } from 'lucide-react';
import { Barber, Service } from '../types';
import { INITIAL_BARBERS } from '../data';

interface SearchDiscoverProps {
  setRoute: (route: string) => void;
  setSelectedBarberId: (id: string) => void;
  filters: { query: string; location: string; category: string; maxPrice: number };
  setSearchFilters: (filters: { query: string; location: string; category: string; maxPrice: number }) => void;
  theme: 'dark' | 'light';
}

export default function SearchDiscover({
  setRoute,
  setSelectedBarberId,
  filters,
  setSearchFilters,
  theme,
}: SearchDiscoverProps) {
  const isDark = theme === 'dark';

  // Extract from parent initial values
  const [query, setQuery] = useState(filters.query || '');
  const [location, setLocation] = useState(filters.location || '');
  const [category, setCategory] = useState(filters.category || '');
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice || 100);
  const [selectedVerifOnly, setSelectedVerifOnly] = useState(false);

  // Filtered array computing
  const filteredBarbers = useMemo(() => {
    return INITIAL_BARBERS.filter(barber => {
      // Name or specialty match
      const titleMatch = barber.name.toLowerCase().includes(query.toLowerCase()) || 
                         barber.specialty.some(s => s.toLowerCase().includes(query.toLowerCase())) ||
                         barber.title.toLowerCase().includes(query.toLowerCase());
      
      // Location match
      const locMatch = barber.location.toLowerCase().includes(location.toLowerCase());

      // Service category check
      const catMatch = category === '' || barber.services.some(s => s.category === category);

      // Checking price ranges
      const priceMatch = barber.services.some(s => s.price <= maxPrice);

      // Verified credentials check
      const verMatch = !selectedVerifOnly || barber.isVerified;

      return titleMatch && locMatch && catMatch && priceMatch && verMatch;
    });
  }, [query, location, category, maxPrice, selectedVerifOnly]);

  const handleInspectProfile = (id: string) => {
    setSelectedBarberId(id);
    setRoute('barber-profile');
  };

  const handleResetFilters = () => {
    setQuery('');
    setLocation('');
    setCategory('');
    setMaxPrice(100);
    setSelectedVerifOnly(false);
  };

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ${isDark ? 'text-zinc-100' : 'text-zinc-800'}`} id="search-view">
      
      {/* Title block */}
      <div className="mb-8 text-left">
        <h1 className="text-3xl md:text-5xl font-serif text-white dark:text-zinc-100 font-bold font-serif-luxury">Discover Master Barbers</h1>
        <p className="text-xs text-zinc-400 mt-2">Find and book precision groomers, top hair designers, and traditional blade artists nearby.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 1. FILTER SIDEBAR (col-span-3) */}
        <div className="lg:col-span-3 space-y-6">
          <div className={`p-5 rounded-2xl border text-left space-y-5 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800/40 pb-3">
              <span className="text-sm font-semibold flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-amber-500" />
                Refine Search
              </span>
              <button 
                onClick={handleResetFilters} 
                className="text-[10px] uppercase font-mono text-amber-500 hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Keyword Search */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Search Keywords</label>
              <div className={`flex items-center gap-2 border px-3 py-2 rounded-xl text-sm ${
                isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
              }`}>
                <Search className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Fade, shaver, Marcus..."
                  className="w-full bg-transparent border-none outline-none focus:ring-0 text-xs placeholder-zinc-500 text-white dark:text-zinc-100"
                />
              </div>
            </div>

            {/* Location Filter */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Location Or City</label>
              <div className={`flex items-center gap-2 border px-3 py-2 rounded-xl text-sm ${
                isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
              }`}>
                <MapPin className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Downtown, Souk, Waterfront..."
                  className="w-full bg-transparent border-none outline-none focus:ring-0 text-xs placeholder-zinc-500 text-white dark:text-zinc-100"
                />
              </div>
            </div>

            {/* Category Select */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">Grooming Specialty</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`w-full text-xs p-3 rounded-xl border ${
                  isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                }`}
              >
                <option value="">All Services</option>
                <option value="haircut">Classic Haircuts</option>
                <option value="shave">Blade & Shaves</option>
                <option value="combo">Value Combos</option>
                <option value="treatment">Skin Deep Care</option>
              </select>
            </div>

            {/* Max Budget Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase font-mono text-zinc-400">
                <span>Maximum Service Cost</span>
                <span className="text-amber-400 font-bold">${maxPrice}</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full accent-amber-500"
              />
              <div className="flex justify-between text-[9px] text-zinc-500">
                <span>$20</span>
                <span>$100</span>
              </div>
            </div>

            {/* Checkbox verification */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="verifOnly"
                checked={selectedVerifOnly}
                onChange={(e) => setSelectedVerifOnly(e.target.checked)}
                className="rounded border-zinc-800 text-amber-500 focus:ring-amber-500 bg-zinc-950"
              />
              <label htmlFor="verifOnly" className="text-xs text-zinc-300 select-none cursor-pointer">Verified Artisans Only</label>
            </div>

          </div>
        </div>

        {/* 2. RESULTS CONTAINER (col-span-9) */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* MAP VISUALIZER DRAWER AT TOP OF RESULTS (High-fidelity vector map of coordinates) */}
          <div className={`p-4 rounded-2xl border text-left space-y-3 ${
            isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <Map className="w-4 h-4 text-amber-500" /> Interactive Districts PlotTER
              </span>
              <span className="text-amber-400 font-bold">{filteredBarbers.length} Active Pins</span>
            </div>

            {/* The Stylized Vectors Map Representation */}
            <div className="relative w-full h-44 rounded-xl overflow-hidden bg-zinc-950 border border-zinc-850 select-none">
              {/* Custom SVG grid background mimicking streets */}
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="streetGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D4AF37" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#streetGrid)" />
                {/* Simulated avenues lines */}
                <line x1="50" y1="0" x2="150" y2="200" stroke="#D4AF37" strokeWidth="2" />
                <line x1="300" y1="0" x2="300" y2="200" stroke="#D4AF37" strokeWidth="1.5" />
                <line x1="0" y1="100" x2="600" y2="100" stroke="#D4AF37" strokeWidth="2.5" />
              </svg>

              {/* Waterway design overlay */}
              <div className="absolute right-0 bottom-0 top-0 w-1/4 bg-blue-950/15 border-l border-cyan-800/20 flex items-center justify-center">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]/20 rotate-90 leading-none">EAST RIVER</span>
              </div>

              {/* Districting signs */}
              <div className="absolute top-3 left-4 text-[9px] uppercase tracking-widest font-mono text-zinc-500 space-y-1">
                <p>● CENTRAL DISTRICT MAP (SFC/NYC)</p>
                <p className="text-amber-500/50">ZOOM LEVEL: 14.5X</p>
              </div>

              {/* Mapping Markers pins */}
              {filteredBarbers.map((b, idx) => {
                // Scatter positions slightly based on lat-lng coordinates roughly mapped to fitting absolute percentages
                const leftPos = idx === 0 ? '25%' : idx === 1 ? '45%' : idx === 2 ? '65%' : '35%';
                const topPos = idx === 0 ? '30%' : idx === 1 ? '60%' : idx === 2 ? '40%' : '75%';

                return (
                  <button
                    key={b.id}
                    onClick={() => handleInspectProfile(b.id)}
                    className="absolute group/pin flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 active:scale-95 transition-transform"
                    style={{ left: leftPos, top: topPos }}
                    title={`Inspect ${b.name}`}
                  >
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-950 border border-amber-500/65 shadow-2xl relative z-10">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping absolute top-1 left-2.5" />
                      <MapPin className="w-3.5 h-3.5 text-amber-400 relative z-10" />
                      <span className="text-[9px] font-mono text-zinc-200 uppercase font-black tracking-wider leading-none">{b.name.split(' ')[0]}</span>
                    </div>
                    {/* Speech bubble arrow indicator */}
                    <div className="w-1.5 h-1.5 bg-zinc-950 border-r border-b border-amber-500/65 rotate-45 transform -translate-y-0.5" />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <span>* Click map pointers to jump directly to detailed portfolio specifications.</span>
              <span>Coordinates synchronized live.</span>
            </div>
          </div>

          {/* Cards list grid (col-span-9 results list) */}
          <div className="space-y-4" id="barbers-search-count">
            
            {filteredBarbers.length === 0 ? (
              <div className="p-12 text-center rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-4">
                <p className="text-zinc-400 text-sm">No distinguished barbers found matching those filter selections.</p>
                <button 
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs uppercase tracking-widest"
                >
                  Reset Filtering Fields
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredBarbers.map((barber) => (
                  <div
                    key={barber.id}
                    className={`p-5 rounded-2xl border text-left flex flex-col md:flex-row gap-5 hover:border-amber-500/30 transition-all ${
                      isDark ? 'bg-zinc-900/50 border-zinc-850' : 'bg-white border-zinc-200'
                    }`}
                  >
                    {/* Left Crop Portrait */}
                    <div className="w-full md:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 bg-zinc-950">
                      <img
                        src={barber.avatar}
                        alt={barber.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Content Details */}
                    <div className="flex-1 flex flex-col justify-between space-y-2">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-serif font-bold text-white dark:text-zinc-100">{barber.name}</h3>
                          <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold">
                            <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                            {barber.rating}
                          </div>
                        </div>

                        <p className="text-[11px] uppercase tracking-wider font-semibold text-amber-500/90 leading-none">{barber.title}</p>
                        <p className="text-xs text-zinc-400 line-clamp-2 pr-1">{barber.bio}</p>
                      </div>

                      {/* Specialties mapping */}
                      <div className="flex flex-wrap gap-1">
                        {barber.specialty.map((item, id) => (
                          <span key={id} className="text-[8px] uppercase tracking-wider font-mono font-bold bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md border border-zinc-700/50">
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Quick CTA Actions Row */}
                      <div className="pt-2 border-t border-zinc-800/40 dark:border-zinc-800/60 flex items-center justify-between text-[11px]">
                        <span className="text-zinc-500 truncate max-w-[150px] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-500" />{barber.location.split(',')[0]}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleInspectProfile(barber.id)}
                            className={`p-2 rounded-lg border flex items-center justify-center gap-1 ${
                              isDark ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100' : 'border-zinc-300 hover:bg-zinc-100 text-zinc-600'
                            }`}
                            title="Inspect bio and gallery"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedBarberId(barber.id);
                              setRoute('book-appointment');
                            }}
                            className="px-4 py-2 rounded-lg bg-amber-400 text-zinc-950 font-bold hover:bg-amber-300 transition-colors flex items-center gap-1"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Book</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
