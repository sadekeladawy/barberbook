import React, { useState } from 'react';
import { Sparkles, Star, MapPin, Scissors, RefreshCw, Layers, Smile, Target, Compass, CornerRightDown } from 'lucide-react';
import { INITIAL_BARBERS } from '../data';

interface AiRecommendation {
  hairstyleName: string;
  description: string;
  barberDirections: string;
  stylingProducts: string[];
  careInterval: string;
  suitabilityIndex: string;
}

interface AiAdvisorProps {
  setRoute: (route: string) => void;
  lang: 'en' | 'ar';
  theme: 'dark' | 'light';
  setSelectedBarberId: (id: string) => void;
}

export default function AiAdvisor({
  setRoute,
  lang,
  theme,
  setSelectedBarberId,
}: AiAdvisorProps) {
  const isDark = theme === 'dark';

  // Selection state variables
  const [genderPref, setGenderPref] = useState('Classic Masculine');
  const [faceShape, setFaceShape] = useState('Oval');
  const [hairTexture, setHairTexture] = useState('Curly');
  const [vibeGoal, setVibeGoal] = useState('Corporate/Professional');

  // Loader & response states
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AiRecommendation | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleAnalizeHairStyle = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    
    try {
      const res = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gender: genderPref,
          faceShape,
          hairTexture,
          vibe: vibeGoal
        })
      });

      if (res.ok) {
        const body: AiRecommendation = await res.json();
        setRecommendation(body);
      } else {
        setErrorMessage('Failed to trigger AI advisor consultation. Secure your local backup config.');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Offline advisor sync lock activated.');
    } finally {
      setLoading(false);
    }
  };

  const handleBookMatchingBarber = (barberId: string) => {
    setSelectedBarberId(barberId);
    setRoute('book-appointment');
  };

  return (
    <div className={`max-w-4xl mx-auto px-4 py-8 ${isDark ? 'text-zinc-100' : 'text-zinc-808'}`} id="ai-advisor-container">
      
      {/* Title Header banner */}
      <div className="mb-10 text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-400/5 text-amber-400 text-[10px] uppercase font-mono tracking-widest font-bold">
          <Sparkles className="w-3.5 h-3.5" /> Google Gemini AI Hair Analysis
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white dark:text-zinc-100 font-bold font-serif-luxury uppercase">Sovereign Haircut Scanner</h1>
        <p className="text-zinc-400 max-w-xl mx-auto text-xs leading-relaxed">
          Select your physical characteristics and style parameters below. Our system queries custom Gemini Flash analytics to formulate professional, personalized grooming recommendations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Input Configuration Form (col-span-5) */}
        <div className="md:col-span-5">
          <form 
            onSubmit={handleAnalizeHairStyle} 
            className={`p-5 rounded-2xl border text-left space-y-4 ${
              isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
            }`}
            id="ai-questionnaire"
          >
            <h3 className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold flex items-center gap-1.5 border-b border-zinc-850 pb-2">
              <Compass className="w-4 h-4" /> Style Questionnaire
            </h3>

            {/* Q1: Target Audience */}
            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] uppercase font-mono text-zinc-400 flex items-center gap-1">
                <Smile className="w-3.5 h-3.5 text-amber-400" /> Style Direction Focus
              </label>
              <select
                value={genderPref}
                onChange={(e) => setGenderPref(e.target.value)}
                className={`w-full p-2.5 rounded-xl border text-xs ${
                  isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                }`}
              >
                <option value="Classic Masculine">Classic Masculine</option>
                <option value="Contemporary Pixie Cuts (Unisex)">Contemporary Pixie Cuts (Unisex)</option>
                <option value="Premium Line-Up Fades">Premium Line-Up Fades</option>
              </select>
            </div>

            {/* Q2: Face Shape */}
            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] uppercase font-mono text-zinc-400 flex items-center gap-1">
                <Smile className="w-3.5 h-3.5 text-amber-400" /> Face Geometry outline
              </label>
              <select
                value={faceShape}
                onChange={(e) => setFaceShape(e.target.value)}
                className={`w-full p-2.5 rounded-xl border text-xs ${
                  isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                }`}
              >
                <option value="Oval">Oval Shapes</option>
                <option value="Round">Round Shapes</option>
                <option value="Square">Square Angles</option>
                <option value="Diamond">Diamond Angles</option>
                <option value="Oblong">Oblong Contours</option>
              </select>
            </div>

            {/* Q3: Hair Texture */}
            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] uppercase font-mono text-zinc-400 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-amber-400" /> Hair Density & Texture
              </label>
              <select
                value={hairTexture}
                onChange={(e) => setHairTexture(e.target.value)}
                className={`w-full p-2.5 rounded-xl border text-xs ${
                  isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                }`}
              >
                <option value="Straight">Pin Straight Blocks</option>
                <option value="Wavy">Wavy Swirls</option>
                <option value="Curly">Tightly Curly Springs</option>
                <option value="Coily">Coily Afro-Springs</option>
              </select>
            </div>

            {/* Q4: Vibe & Goal */}
            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] uppercase font-mono text-zinc-400 flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-amber-400" /> Life Vibe & Care Priority
              </label>
              <select
                value={vibeGoal}
                onChange={(e) => setVibeGoal(e.target.value)}
                className={`w-full p-2.5 rounded-xl border text-xs ${
                  isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                }`}
              >
                <option value="Corporate/Professional">Corporate / High Prestige</option>
                <option value="Rugged/Outdoorsy">Rugged / Outdoorsy Wilderness</option>
                <option value="High-fashion/Artistic">Avant-Garde Studio Style</option>
                <option value="Low-maintenance">Rapid Buzz Low-Maintenance</option>
              </select>
            </div>

            <button
               type="submit"
               disabled={loading}
               className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs text-zinc-955 flex items-center justify-center gap-2 transform active:scale-95 transition-all ${
                 loading ? 'bg-zinc-800 text-zinc-500 cursor-wait' : 'bg-amber-400 hover:bg-amber-300 shadow-xl gold-glow text-zinc-950'
               }`}
               id="generate-rec-btn"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-zinc-950" />}
              <span>{loading ? 'Consulting Gemini...' : 'Formulate Analysis'}</span>
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Results recommendations cards presentation (col-span-7) */}
        <div className="md:col-span-7">
          {loading ? (
            <div className={`p-12 border rounded-2xl text-center space-y-6 flex flex-col items-center justify-center min-h-[350px] ${
              isDark ? 'bg-zinc-900/40 border-zinc-800' : 'bg-white border-zinc-250'
            }`}>
              <div className="p-4 rounded-full bg-amber-400/10 border border-amber-500/20 text-amber-400 animate-spin">
                <Scissors className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold">Scanning Texture Contours...</p>
                <div className="text-[11px] text-zinc-400 max-w-sm mx-auto font-light space-y-1">
                  <p className="animate-pulse">“Google Gemini model gemini-3.5-flash is synthesizing physical geometries against award-winning barber catalogs...”</p>
                </div>
              </div>
            </div>
          ) : recommendation ? (
            <div className="space-y-6 animate-fade-in" id="ai-rec-result">
              
              {/* Recommendation card */}
              <div className={`p-6 rounded-2xl border text-left space-y-4 relative ${
                isDark ? 'bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800' : 'bg-white border-zinc-250'
              }`}>
                {/* Visual suitability badge absolute */}
                <div className="absolute top-4 right-4 bg-amber-400/10 border border-amber-500/25 text-amber-400 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                  {recommendation.suitabilityIndex}
                </div>

                <div className="space-y-1.5">
                  <p className="text-[9px] uppercase font-mono text-zinc-500">RECOMMENDED CUT & ALIGNMENT</p>
                  <h2 className="text-2xl md:text-3xl font-serif text-amber-400 font-bold font-serif-luxury">{recommendation.hairstyleName}</h2>
                </div>

                <p className="text-xs leading-relaxed text-zinc-300 font-light">{recommendation.description}</p>

                {/* Barber directions box */}
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 space-y-2 text-xs leading-relaxed text-zinc-300 font-mono">
                  <span className="text-[9px] uppercase text-zinc-500 block font-bold">Directions for Your Barber:</span>
                  <p>“{recommendation.barberDirections}”</p>
                </div>

                {/* Products, Care rows */}
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase text-zinc-500">Styling Pomades / Clay</span>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-zinc-300">
                      {recommendation.stylingProducts.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase text-zinc-500">Care Recurrence</span>
                    <p className="text-white dark:text-zinc-100 font-bold">{recommendation.careInterval}</p>
                  </div>
                </div>

                {/* CTA suggestion: recommended barber */}
                <div className="pt-4 border-t border-zinc-800/40 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-amber-400/10 text-amber-500 flex items-center justify-center font-serif font-black">M</div>
                    <div>
                      <p className="text-[10px] text-zinc-500">RECOMMENDED SPECIALIST</p>
                      <p className="font-bold text-white dark:text-zinc-100">Marcus Vance</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleBookMatchingBarber('b1')}
                    className="px-4 py-2 rounded-lg bg-amber-400 text-zinc-950 font-bold text-[10px] uppercase font-mono tracking-wider hover:bg-amber-300 transition-colors"
                  >
                    Lock Session
                  </button>
                </div>

              </div>
              
              <button
                onClick={() => setRecommendation(null)}
                className="text-xs text-zinc-400 hover:text-amber-400 font-mono uppercase tracking-widest font-bold flex items-center justify-center gap-1.5 mx-auto"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-500" /> Re-trigger Questionnaire
              </button>

            </div>
          ) : (
            <div className={`p-8 border rounded-2xl text-center space-y-4 min-h-[300px] flex flex-col items-center justify-center ${
              isDark ? 'bg-zinc-900/40 border-zinc-800' : 'bg-white border-zinc-250'
            }`}>
              <CornerRightDown className="w-8 h-8 text-amber-400 animate-bounce" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white dark:text-zinc-100 uppercase tracking-wider font-mono">Consultation Pending</h4>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed">Submit the styling questionnaire on the left to activate Gemini Flash hair consultancy recommendations.</p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
