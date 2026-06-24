import React, { useState } from 'react';
import { Search, MapPin, Building2, CircleDollarSign, CalendarDays } from 'lucide-react';
import { neighborhoods } from '../data';

interface HeroSectionProps {
  onSearch: (filters: {
    location: string;
    type: string;
    budget: string;
    purpose: string;
  }) => void;
  onBrowseProperties: () => void;
  onScheduleInspection: () => void;
}

export default function HeroSection({
  onSearch,
  onBrowseProperties,
  onScheduleInspection
}: HeroSectionProps) {
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');
  const [purpose, setPurpose] = useState('buy');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ location, type, budget, purpose });
  };

  const propertyTypes = [
    { value: 'mansion', label: 'Luxury Mansion' },
    { value: 'villa', label: 'Contemporary Villa' },
    { value: 'penthouse', label: 'Skyview Penthouse' },
    { value: 'terrace', label: 'Terrace Duplex' },
    { value: 'apartment', label: 'Serviced Apartment' },
    { value: 'land', label: 'Land Banking Plot' },
  ];

  const budgetRanges = [
    { value: 'under-50m', label: 'Below ₦50 Million' },
    { value: '50m-200m', label: '₦50M - ₦200 Million' },
    { value: '200m-500m', label: '₦200M - ₦500 Million' },
    { value: '500m-1b', label: '₦500M - ₦1 Billion' },
    { value: 'over-1b', label: 'Above ₦1 Billion' },
  ];

  return (
    <div className="relative bg-[#0A2342] py-20 lg:py-28 overflow-hidden flex flex-col items-center">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30 transition-transform duration-[20s]"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80")',
          }}
        />
        <div className="absolute inset-0 opacity-90 bg-[radial-gradient(circle_at_center,_#1a3a5f_0%,_#0A2342_100%)]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-full opacity-10 border-l border-[#C8A44D] transform skew-x-12 translate-x-16" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Anti-Scam Verification Tag */}
        <div className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-md text-[#C8A44D] text-xs font-bold uppercase tracking-widest mb-6 border border-white/5">
          ✓ Verified by Abuja Land Registry &bull; AGIS Audited
        </div>

        {/* Hero Headlines */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4 max-w-4xl mx-auto tracking-tight font-display">
          Find Your Dream Property in <span className="text-[#C8A44D]">Abuja</span> Without Stress
        </h1>
        
        <p className="text-white/80 text-sm sm:text-base flex flex-wrap gap-x-6 gap-y-2 justify-center mb-10 max-w-2xl mx-auto">
          <span className="flex items-center gap-1.5">✓ Virtual Tours</span>
          <span className="flex items-center gap-1.5">✓ Secure Transactions</span>
          <span className="flex items-center gap-1.5">✓ Expert Guidance</span>
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={onBrowseProperties}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#C8A44D] hover:bg-[#b08d3a] text-[#0A2342] text-xs font-bold uppercase tracking-wider rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            Browse Properties
          </button>
          <button
            onClick={onScheduleInspection}
            className="w-full sm:w-auto px-8 py-3.5 border border-white/30 hover:bg-white hover:text-[#0A2342] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            Schedule Inspection
          </button>
        </div>

        {/* Search Engine Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-5 lg:p-6 text-gray-800 text-left border border-black/5 relative z-20 translate-y-12 lg:translate-y-16">
          <form onSubmit={handleSearchSubmit}>
            {/* Purpose Tabs */}
            <div className="flex border-b border-gray-100 mb-5">
              <button
                type="button"
                onClick={() => setPurpose('buy')}
                className={`pb-2.5 px-5 text-xs font-bold tracking-wider uppercase border-b-2 transition-colors ${
                  purpose === 'buy'
                    ? 'border-[#C8A44D] text-[#0A2342]'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                Buy Property
              </button>
              <button
                type="button"
                onClick={() => setPurpose('rent')}
                className={`pb-2.5 px-5 text-xs font-bold tracking-wider uppercase border-b-2 transition-colors ${
                  purpose === 'rent'
                    ? 'border-[#C8A44D] text-[#0A2342]'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                Rent
              </button>
              <button
                type="button"
                onClick={() => setPurpose('short-let')}
                className={`pb-2.5 px-5 text-xs font-bold tracking-wider uppercase border-b-2 transition-colors ${
                  purpose === 'short-let'
                    ? 'border-[#C8A44D] text-[#0A2342]'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                Short-Let
              </button>
            </div>

            {/* Selection Grid */}
            <div className="bg-gray-50/50 rounded-xl p-2 border border-gray-100 flex flex-col md:flex-row items-stretch gap-2">
              {/* Location */}
              <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-200/60 flex flex-col justify-center">
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider flex items-center">
                  <MapPin className="h-3 w-3 text-[#C8A44D] mr-1" /> Location
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full text-xs font-bold outline-none bg-transparent py-1 cursor-pointer text-gray-800"
                >
                  <option value="">Maitama & Asokoro</option>
                  {neighborhoods.map((n) => (
                    <option key={n.id} value={n.name}>
                      {n.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Property Type */}
              <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-200/60 flex flex-col justify-center">
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider flex items-center">
                  <Building2 className="h-3 w-3 text-[#C8A44D] mr-1" /> Property Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full text-xs font-bold outline-none bg-transparent py-1 cursor-pointer text-gray-800"
                >
                  <option value="">Luxury Villa</option>
                  {propertyTypes.map((pt) => (
                    <option key={pt.value} value={pt.value}>
                      {pt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget */}
              <div className="flex-1 px-4 py-2 border-b md:border-b-0 flex flex-col justify-center">
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider flex items-center">
                  <CircleDollarSign className="h-3 w-3 text-[#C8A44D] mr-1" /> Budget (₦)
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full text-xs font-bold outline-none bg-transparent py-1 cursor-pointer text-gray-800"
                >
                  <option value="">No Maximum Limit</option>
                  {budgetRanges.map((br) => (
                    <option key={br.value} value={br.value}>
                      {br.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search Trigger */}
              <button
                type="submit"
                className="bg-[#0A2342] hover:bg-black text-white px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer w-full md:w-auto"
              >
                <Search className="h-4 w-4 text-[#C8A44D]" />
                <span>Search Properties</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
