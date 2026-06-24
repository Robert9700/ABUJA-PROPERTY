import React, { useState, useEffect } from 'react';
import { Mail, X, Gift, ShieldAlert, Key, Check } from 'lucide-react';
import { Lead } from '../types';

interface PopUpOffersProps {
  onAddLead: (lead: Omit<Lead, 'id' | 'timestamp' | 'status'>) => void;
}

export default function PopUpOffers({ onAddLead }: PopUpOffersProps) {
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [showStickyPromo, setShowStickyPromo] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Simulate Exit Intent - Show after 15 seconds if they haven't dismissed it
  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed = localStorage.getItem('exit_intent_dismissed');
      if (!dismissed) {
        setShowExitIntent(true);
      }
    }, 16000); // Trigger after 16 seconds of browse time

    return () => clearTimeout(timer);
  }, []);

  const handleDismissExitIntent = () => {
    setShowExitIntent(false);
    localStorage.setItem('exit_intent_dismissed', 'true');
  };

  const handleExitIntentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    onAddLead({
      type: 'guide_download',
      name: name || 'Interested Lead',
      email: email,
      phone: phone || 'N/A',
      details: 'Exit Intent Opt-in: Get 5 Verified Abuja Properties Under Budget',
      budget: 'Under 100M'
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        handleDismissExitIntent();
      }, 3000);
    }, 1500);
  };

  return (
    <>
      {/* 1. Floating Promo Sticky Badge (Bottom Left) */}
      {showStickyPromo && (
        <div className="fixed bottom-6 left-6 z-40 max-w-sm bg-white text-gray-800 rounded-xl shadow-2xl p-4 border border-[#C8A44D] animate-bounce-slow flex items-start space-x-3">
          <div className="bg-[#0A2342] text-[#C8A44D] p-2 rounded-lg">
            <Gift className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#C8A44D] uppercase tracking-wider font-mono">Special Investor Offer</span>
              <button 
                onClick={() => setShowStickyPromo(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs font-bold text-[#0A2342] mt-1 leading-snug">
              Get 5 Verified Abuja Properties Under Your Budget
            </p>
            <p className="text-[10px] text-gray-500 mt-1">
              Direct off-plan list straight from developer portfolios.
            </p>
            <button 
              onClick={() => {
                setShowStickyPromo(false);
                setShowExitIntent(true);
              }}
              className="text-[11px] font-bold text-[#0A2342] hover:text-[#C8A44D] mt-2 block hover:underline"
            >
              Claim Property Deal Pack &rarr;
            </button>
          </div>
        </div>
      )}

      {/* 2. Exit Intent / Idle Modal Pop-up */}
      {showExitIntent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl border-t-8 border-[#C8A44D]">
            
            {/* Close */}
            <button 
              onClick={handleDismissExitIntent}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 p-1.5 rounded-full"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="text-center space-y-2">
                <div className="bg-[#0A2342]/10 text-[#0A2342] h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <ShieldAlert className="h-6 w-6 stroke-[2.5]" />
                </div>
                <h3 className="text-xl font-black text-gray-900 tracking-tight">Wait! Protect Your Capital From Scams</h3>
                <p className="text-xs text-gray-500">
                  Before you browse elsewhere, secure our audited catalogue of <strong>5 Verified Abuja Properties Under Your Specific Budget</strong>. All properties feature full AGIS C-of-O title clearance.
                </p>
              </div>

              {success ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center animate-fadeIn space-y-2">
                  <Check className="h-8 w-8 text-emerald-600 mx-auto stroke-[3]" />
                  <span className="text-emerald-700 font-bold text-sm block">Scam-Protection List Sent!</span>
                  <p className="text-xs text-gray-500">
                    Check your email and phone WhatsApp for your customized Abuja real estate deal pack.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleExitIntentSubmit} className="space-y-3 pt-2">
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aliyu Dangote"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. aliyu@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">WhatsApp / Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +234 810 555 4321"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-[#0A2342] hover:bg-[#13375e] text-white font-bold text-xs uppercase tracking-widest rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer mt-4"
                  >
                    {isSubmitting ? 'Verifying Coordinates...' : 'Get Audited Property List'}
                  </button>
                </form>
              )}

              <div className="flex items-center justify-center space-x-1.5 pt-3 border-t border-gray-100 text-[9px] text-gray-400">
                <Key className="h-3.5 w-3.5 text-[#C8A44D]" />
                <span>100% Secure &bull; No scam guarantee</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Global Fixed Sticky WhatsApp Button (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="https://api.whatsapp.com/send?phone=2348000000000&text=Hello%20Abuja%20Property%20Hub,%20I%20am%20interested%20in%20obtaining%20verified%20properties%20in%20Abuja.%20Please%20schedule%20a%20consultation."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group"
          title="Chat with Abuja Agent"
        >
          {/* Logo WhatsApp */}
          <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 2c-5.502 0-9.973 4.471-9.973 9.973 0 1.761.458 3.414 1.258 4.864l-1.336 4.887 5.003-1.312a9.924 9.924 0 004.916 1.3c5.501 0 9.972-4.47 9.972-9.973S17.531 2 12.031 2zm6.273 14.167c-.258.728-1.29 1.41-1.782 1.488-.344.055-.838.163-2.39-.472-1.986-.81-3.232-2.831-3.33-2.966-.099-.133-.807-.945-.807-1.802 0-.858.45-1.278.61-1.442.16-.164.354-.205.472-.205s.236-.001.338.005c.107.006.252-.041.393.298.144.348.491 1.2.534 1.287.043.089.072.191.013.307-.058.117-.089.191-.177.293-.089.103-.187.23-.267.31-.089.088-.182.185-.078.363.104.179.463.764.992 1.236.682.608 1.254.796 1.429.873.177.078.28.064.385-.058.105-.121.452-.524.573-.703.12-.178.241-.149.402-.089.162.06.1.48 1.223.957.121.051.157.172.193.252s-.012.793-.27 1.52z"/>
          </svg>
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-bold uppercase tracking-wider block">
            Agent WhatsApp
          </span>
        </a>
      </div>
    </>
  );
}
