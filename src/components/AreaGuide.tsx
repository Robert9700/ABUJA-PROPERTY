import React, { useState } from 'react';
import { Neighborhood } from '../types';
import { neighborhoods } from '../data';
import { MapPin, Shield, Compass, School, Activity, ShoppingBag, Landmark, Key } from 'lucide-react';

export default function AreaGuide() {
  const [selectedAreaId, setSelectedAreaId] = useState(neighborhoods[0].id);

  const selectedArea = neighborhoods.find((n) => n.id === selectedAreaId) || neighborhoods[0];

  return (
    <div className="space-y-8">
      {/* Introduction Card */}
      <div className="bg-[#0A2342] text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border-b-4 border-[#C8A44D]">
        <div className="relative z-10 max-w-3xl">
          <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block mb-1">
            Abuja District Intelligence Desk
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Detailed Neighborhood & Infrastructure Guides
          </h2>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            Abuja is a master-planned Federal Capital Territory divided into phases. Each district offers an entirely different security infrastructure, average price indices, school structures, and lifestyle convenience. Inspect our detailed compliance profiles below to choose the perfect location.
          </p>
        </div>
      </div>

      {/* Main Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side: District List */}
        <div className="space-y-2.5">
          <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-1">
            Select a District
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {neighborhoods.map((n) => (
              <button
                key={n.id}
                onClick={() => setSelectedAreaId(n.id)}
                className={`w-full text-left p-3.5 rounded-xl border text-xs font-bold uppercase tracking-wide transition-all flex items-center justify-between cursor-pointer ${
                  selectedAreaId === n.id
                    ? 'bg-[#0A2342] border-[#0A2342] text-[#C8A44D] shadow-md pl-5'
                    : 'bg-white border-gray-100 hover:border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span>{n.name}</span>
                <span className={`h-2 w-2 rounded-full ${
                  n.securityLevel === 'Maximum' ? 'bg-emerald-500' : 'bg-emerald-400'
                }`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: District Intelligence Sheet */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Header image and main stats banner */}
            <div className="relative h-48 sm:h-64 bg-slate-100 overflow-hidden">
              <img
                src={selectedArea.image}
                alt={selectedArea.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
                <div>
                  <div className="flex items-center space-x-1.5 text-xs text-[#C8A44D] font-bold uppercase tracking-widest mb-1">
                    <MapPin className="h-4 w-4" />
                    <span>Federal Capital Territory District Guide</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight">{selectedArea.name}</h3>
                </div>

                <div className="flex space-x-3 text-center">
                  <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    <span className="text-[9px] uppercase text-gray-300 block font-semibold">Security</span>
                    <span className="text-xs font-bold text-emerald-400">{selectedArea.securityLevel}</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                    <span className="text-[9px] uppercase text-gray-300 block font-semibold">Accessibility</span>
                    <span className="text-xs font-bold text-[#C8A44D]">Top-Tier</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Price Index and investment summary */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-gray-100">
                {/* Buy vs Rent prices */}
                <div className="bg-gray-50/60 rounded-xl p-5 border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                    <Landmark className="h-4 w-4 text-[#C8A44D] mr-1.5" />
                    <span>Pricing Indices (Average)</span>
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-500 font-medium">Average Buy (Duplex/Plot):</span>
                      <span className="font-bold text-gray-900">{selectedArea.avgPriceBuy}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-500 font-medium">Average Rent (Standard Year):</span>
                      <span className="font-bold text-[#0A2342]">{selectedArea.avgPriceRent}</span>
                    </div>
                  </div>
                </div>

                {/* Investment Scope */}
                <div className="bg-gray-50/60 rounded-xl p-5 border border-gray-100 space-y-3">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                    <Compass className="h-4 w-4 text-[#C8A44D] mr-1.5" />
                    <span>Investment Opportunities</span>
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    {selectedArea.investmentOpportunity}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">District Character & Overview</h4>
                <p className="text-sm text-gray-600 leading-relaxed text-justify">
                  {selectedArea.description}
                </p>
              </div>

              {/* Infrastructure Checklist Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
                {/* Schools list */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-1.5">
                    <School className="h-4 w-4 text-[#C8A44D]" />
                    <span>Top Local Schools</span>
                  </h5>
                  <ul className="space-y-1.5">
                    {selectedArea.schools.map((school, i) => (
                      <li key={i} className="text-xs text-gray-600 font-medium list-disc ml-4">{school}</li>
                    ))}
                  </ul>
                </div>

                {/* Hospitals list */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-1.5">
                    <Activity className="h-4 w-4 text-emerald-500" />
                    <span>Top Healthcare Centers</span>
                  </h5>
                  <ul className="space-y-1.5">
                    {selectedArea.hospitals.map((hosp, i) => (
                      <li key={i} className="text-xs text-gray-600 font-medium list-disc ml-4">{hosp}</li>
                    ))}
                  </ul>
                </div>

                {/* Shopping list */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-1.5">
                    <ShoppingBag className="h-4 w-4 text-purple-500" />
                    <span>Retails & Shopping</span>
                  </h5>
                  <ul className="space-y-1.5">
                    {selectedArea.shoppingCentres.map((shop, i) => (
                      <li key={i} className="text-xs text-gray-600 font-medium list-disc ml-4">{shop}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Security & Access detailed cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-gray-100">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Security System Status</span>
                    <span className="text-xs font-bold text-gray-900 block mt-0.5">{selectedArea.securityLevel} Security Zone</span>
                    <p className="text-[11px] text-gray-500 mt-1 leading-normal">
                      Monitored regularly by coordinated armed response patrols, localized checkpoints, and elite security services. High protection rating.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-start space-x-3">
                  <Compass className="h-5 w-5 text-[#0A2342] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Roads & Grid Access</span>
                    <span className="text-xs font-bold text-gray-900 block mt-0.5">Dual-Carriageway Accessibility</span>
                    <p className="text-[11px] text-gray-500 mt-1 leading-normal">
                      {selectedArea.accessibility} Immediate routes linking outer rings and federal administrative corridors.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
