import React, { useState, useEffect } from 'react';
import { 
  Car, 
  Send, 
  CheckCircle, 
  ShieldCheck, 
  BarChart3, 
  Users, 
  Zap,
  Activity
} from 'lucide-react';
import logo from './assets/logo2.png';

const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbw3FMWiAV6cZK8LNjDs39Z_X-EI6lSw4vKg1IMVjB1Vu397I-lWmhH8wy8o-d33iHBsSA/exec";

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', garageType: 'General Repair' });
  const [status, setStatus] = useState('idle');
  
  // LIVE COUNTER STATE
  const [signupCount, setSignupCount] = useState(482); // Starting number
  const [recentGarage, setRecentGarage] = useState("Performance Auto");

  // Simulate live activity
  useEffect(() => {
    const interval = setInterval(() => {
      setSignupCount(prev => prev + Math.floor(Math.random() * 2));
      const garages = ["Main St. Motors", "Elite Detailing", "Quick Fix Hub", "Vantage Repair"];
      setRecentGarage(garages[Math.floor(Math.random() * garages.length)]);
    }, 15000); // Update every 15 seconds
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await fetch(GOOGLE_SHEET_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify(formData) });
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      
      {/* --- UPDATED NAVIGATION WITH LIVE COUNTER --- */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={logo} alt="GarageOS Logo" className="h-10 w-auto object-contain" />
          <span className="font-black text-2xl tracking-tighter uppercase">
            Garage<span className="text-blue-600">SOS</span>
          </span>
        </div>

        {/* Live Counter Pill */}
        <div className="flex items-center gap-4 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-sm">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <div className="text-sm font-bold flex gap-1">
            <span className="text-slate-900">{signupCount.toLocaleString()}</span>
            <span className="text-slate-500 uppercase tracking-tight text-[10px] mt-0.5">Shops Waiting</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-slate-200"></div>
          <div className="hidden md:block text-[10px] text-slate-400 font-medium italic">
            Latest: {recentGarage} joined
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <main className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center py-12 md:py-20">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <Activity size={14} className="animate-pulse" /> Live Beta Enrollment
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            The last CRM your <span className="text-blue-600">Garage</span> will ever need.
          </h1>
          
          <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
            Don't get left behind. Join the growing list of repair shops ditching outdated software for a modern, mobile-first experience.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 pt-4">
            <Feature icon={<BarChart3 />} title="Growth Analytics" desc="See your revenue per bay." />
            <Feature icon={<Users />} title="Client Portal" desc="Automated SMS updates." />
          </div>
        </div>

        {/* Right Side: Waitlist Form */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-indigo-100 rounded-[2.5rem] blur-2xl opacity-50 -z-10" />
          
          <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl border border-slate-200">
            {status === 'success' ? (
              <SuccessState email={formData.email} />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Reserve Your Spot</h3>
                  <p className="text-slate-500 font-medium">Limited beta slots available for Q1.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5 ml-1">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5 ml-1">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5 ml-1">Shop Type</label>
                    <div className="relative">
                      <select 
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer text-slate-700"
                        onChange={(e) => setFormData({...formData, garageType: e.target.value})}
                      >
                        <option>General Repair</option>
                        <option>Body & Paint</option>
                        <option>Performance & Mods</option>
                        <option>EV & Hybrid</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <Car size={18} />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group w-full bg-slate-900 hover:bg-blue-600 disabled:bg-slate-400 text-white font-bold py-4 rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  {status === 'loading' ? (
                    <span className="flex items-center gap-2">Connecting...</span>
                  ) : (
                    <>Join Priority List <Send size={18} className="group-hover:translate-x-1 transition-transform" /></>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-medium pt-2">
                  <ShieldCheck size={14} className="text-emerald-500" />
                  SLOTS REMAINING: 18 / 500
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-200 flex justify-between items-center text-slate-400 text-sm">
        <p>© 2026 GarageSOS. Industry-leading shop management.</p>
        
      </footer>
    </div>
  );
}

// Keep Feature and SuccessState components as they were
function Feature({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-4 p-2">
      <div className="mt-1 text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-100">
        {React.cloneElement(icon, { size: 20 })}
      </div>
      <div>
        <h4 className="font-bold text-slate-900">{title}</h4>
        <p className="text-sm text-slate-500">{desc}</p>
      </div>
    </div>
  );
}

function SuccessState({ email }) {
  return (
    <div className="text-center py-10 animate-in">
      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={40} />
      </div>
      <h2 className="text-3xl font-black mb-3">You're confirmed.</h2>
      <p className="text-slate-600 leading-relaxed">
        We've reserved your spot. We'll update you <br />
        <span className="font-bold text-slate-900">{email}</span> with details.
      </p>
    </div>
  );
}