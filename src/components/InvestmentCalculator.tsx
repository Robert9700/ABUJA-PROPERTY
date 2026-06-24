import React, { useState } from 'react';
import { Landmark, TrendingUp, BarChart4, ArrowUpRight, ShieldCheck, Download } from 'lucide-react';

interface InvestmentCalculatorProps {
  onAddLead: (lead: {
    type: 'guide_download';
    name: string;
    email: string;
    phone: string;
    details: string;
    budget: string;
  }) => void;
}

export default function InvestmentCalculator({ onAddLead }: InvestmentCalculatorProps) {
  const [model, setModel] = useState<'land' | 'shortlet' | 'luxury' | 'student' | 'smart'>('shortlet');
  const [capital, setCapital] = useState(100000000); // 100 Million default
  const [years, setYears] = useState(5);

  // Lead capture within calculator
  const [guideName, setGuideName] = useState('');
  const [guideEmail, setGuideEmail] = useState('');
  const [guidePhone, setGuidePhone] = useState('');
  const [isDownloaded, setIsDownloaded] = useState(false);

  // Real estate models data
  const models = {
    shortlet: {
      name: 'Short-Let Apartments',
      location: 'Wuse II, Jabi, Guzape',
      avgYield: 15.4, // annual rental yield
      avgAppreciation: 12.0, // annual property value appreciation
      description: 'Fully furnished apartments rented per night. Excellent liquidity and daily cashflow driven by visiting business executives and diaspora tourists.'
    },
    land: {
      name: 'Land Banking Schemes',
      location: 'Lugbe, Lokogoma, Katampe Ext',
      avgYield: 0, // No rental income
      avgAppreciation: 32.0, // Massive land capital growth
      description: 'Buying raw land in rapid developmental corridors of Abuja. Extremely high capital growth potential with near-zero facilities management overheads.'
    },
    luxury: {
      name: 'Luxury Homes / Embassy Lettings',
      location: 'Maitama, Asokoro, Guzape',
      avgYield: 6.8, 
      avgAppreciation: 15.0,
      description: 'Ultra-premium duplexes leased to embassies, corporate bodies, or high-profile diplomats. Rent is typically paid upfront in multi-year bulk blocks.'
    },
    student: {
      name: 'Student Housing Blocks',
      location: 'Gwarinpa, Lugbe, Lokogoma',
      avgYield: 11.2,
      avgAppreciation: 8.5,
      description: 'Localized student/professional co-living quarters close to Abuja universities and business plazas. Consistent high occupancy with stable yields.'
    },
    smart: {
      name: 'Smart Estates Off-Plan Duplexes',
      location: 'Katampe, Gwarinpa, Life Camp',
      avgYield: 8.9,
      avgAppreciation: 18.5,
      description: 'Buying into smart gated communities at off-plan pricing. Benefit from massive appreciation of up to 40% as construction progresses to completion.'
    }
  };

  const selectedModel = models[model];

  // Calculations
  const calculateProjections = () => {
    let currentVal = capital;
    let accumulatedRental = 0;
    const yearlyBreakdown: { year: number; value: number; rent: number; totalWealth: number }[] = [];

    for (let i = 1; i <= years; i++) {
      // capital appreciates
      const appreciationAmt = currentVal * (selectedModel.avgAppreciation / 100);
      currentVal += appreciationAmt;

      // rental yield earned on current appreciated value
      const rentAmt = currentVal * (selectedModel.avgYield / 100);
      accumulatedRental += rentAmt;

      yearlyBreakdown.push({
        year: i,
        value: currentVal,
        rent: accumulatedRental,
        totalWealth: currentVal + accumulatedRental
      });
    }

    return {
      finalValue: currentVal,
      totalRentEarned: accumulatedRental,
      totalWealth: currentVal + accumulatedRental,
      netProfit: (currentVal + accumulatedRental) - capital,
      roiPercent: (((currentVal + accumulatedRental) - capital) / capital) * 100,
      breakdown: yearlyBreakdown
    };
  };

  const results = calculateProjections();

  const handleDownloadGuide = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLead({
      type: 'guide_download',
      name: guideName,
      email: guideEmail,
      phone: guidePhone,
      details: `Downloaded Free Investment Guide - Modeled: ${selectedModel.name}, Capital: ₦${capital.toLocaleString()}`,
      budget: `₦${capital.toLocaleString()}`
    });
    setIsDownloaded(true);
    setTimeout(() => {
      setGuideName('');
      setGuideEmail('');
      setGuidePhone('');
      setIsDownloaded(false);
    }, 4000);
  };

  const formatNaira = (num: number) => {
    if (num >= 1000000000) return `₦${(num / 1000000000).toFixed(2)} Billion`;
    if (num >= 1000000) return `₦${(num / 1000000).toFixed(1)} Million`;
    return `₦${num.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  };

  return (
    <div className="space-y-10">
      {/* Introduction Card */}
      <div className="bg-[#0A2342] text-white rounded-2xl p-8 shadow-xl relative overflow-hidden border-b-4 border-[#C8A44D]">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
          <Landmark className="h-64 w-64 -mr-10 -mt-10" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block mb-2">
            Wealth Generation Portal
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Abuja Real Estate Investment Opportunities
          </h2>
          <p className="text-sm text-gray-300 mt-3 leading-relaxed">
            Real estate in Abuja is not just about shelter; it is one of the most robust wealth-creation mechanisms in West Africa. Under the Land Use Act, Abuja properties represent highly secure, solid-brick inflation protection. Select your preferred asset model below, simulate your outcomes, and download our exclusive Investor prospectus.
          </p>
        </div>
      </div>

      {/* Interactive Projections Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 Columns: Controls & Visual results */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
            <h3 className="text-base font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-2 border-b border-gray-100 pb-3">
              <BarChart4 className="h-5 w-5 text-[#C8A44D]" />
              <span>Interactive ROI Sandbox Simulator</span>
            </h3>

            {/* Step 1: Select Model */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                1. Select Asset Investment Class
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {(Object.keys(models) as Array<keyof typeof models>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setModel(key)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      model === key
                        ? 'border-[#0A2342] bg-[#0A2342] text-white shadow-md font-bold'
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-medium'
                    }`}
                  >
                    <span className="block text-xs uppercase tracking-wide leading-tight">{models[key].name.split(' ')[0]}</span>
                    <span className="text-[10px] text-gray-400 font-semibold block mt-1">
                      {models[key].avgYield + models[key].avgAppreciation}% ROI
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Model description snippet */}
            <div className="bg-gray-50 rounded-xl p-4 border-l-4 border-[#C8A44D] text-xs">
              <div className="flex justify-between items-center flex-wrap gap-2 mb-2">
                <span className="font-bold text-gray-900">{selectedModel.name} Model</span>
                <span className="text-[10px] bg-white border font-bold px-2 py-0.5 rounded text-gray-500">
                  Target Areas: {selectedModel.location}
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed mb-3">{selectedModel.description}</p>
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-200/60 text-center">
                <div>
                  <span className="text-[10px] uppercase text-gray-400 block font-semibold">Avg. Rental Yield / yr</span>
                  <span className="text-sm font-bold text-gray-900">+{selectedModel.avgYield}%</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-gray-400 block font-semibold">Avg. Appreciation / yr</span>
                  <span className="text-sm font-bold text-[#C8A44D]">+{selectedModel.avgAppreciation}%</span>
                </div>
              </div>
            </div>

            {/* Step 2: Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {/* Capital Slider */}
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                  <span className="uppercase tracking-wide">Initial Principal</span>
                  <span className="text-[#C8A44D]">{formatNaira(capital)}</span>
                </div>
                <input
                  type="range"
                  min="5000000" // 5 Million
                  max="1000000000" // 1 Billion
                  step="5000000"
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full accent-[#0A2342] cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-400">
                  <span>₦5 Million</span>
                  <span>₦1 Billion (UHNW Tier)</span>
                </div>
              </div>

              {/* Holding Period Slider */}
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                  <span className="uppercase tracking-wide">Holding Horizon</span>
                  <span className="text-[#C8A44D]">{years} Years</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-[#0A2342] cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-400">
                  <span>1 Year</span>
                  <span>10 Years max hold</span>
                </div>
              </div>
            </div>

            {/* Yearly returns visualization chart mock */}
            <div className="pt-4 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                Wealth Progression Timeline ({years} Years Hold)
              </label>
              
              <div className="space-y-3">
                {results.breakdown.map((item) => {
                  const percentage = (item.totalWealth / results.totalWealth) * 100;
                  return (
                    <div key={item.year} className="flex items-center space-x-3 text-xs">
                      <span className="w-12 text-gray-400 font-bold text-right font-mono">Year {item.year}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden relative shadow-inner">
                        {/* Appreciation color */}
                        <div 
                          className="bg-[#0A2342] h-full absolute left-0 top-0 rounded-l-full transition-all duration-500 flex items-center pl-3 text-[9px] text-white font-bold"
                          style={{ width: `${(item.value / results.totalWealth) * percentage}%` }}
                        >
                          {/* Only show label if big enough */}
                          {percentage > 25 && 'Asset Appreciation'}
                        </div>
                        {/* Rental Yield color */}
                        {selectedModel.avgYield > 0 && (
                          <div 
                            className="bg-[#C8A44D] h-full absolute top-0 transition-all duration-500 border-l border-[#FCFBF9]"
                            style={{ 
                              left: `${(item.value / results.totalWealth) * percentage}%`,
                              width: `${(item.rent / results.totalWealth) * percentage}%`
                            }}
                          />
                        )}
                      </div>
                      <span className="w-24 text-gray-800 font-bold font-mono text-right">{formatNaira(item.totalWealth)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end space-x-4 mt-4 text-[10px] text-gray-400">
                <div className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#0A2342] block" />
                  <span>Property Appreciation</span>
                </div>
                {selectedModel.avgYield > 0 && (
                  <div className="flex items-center space-x-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#C8A44D] block" />
                    <span>Rental Yield Accumulation</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Calculations Outputs & Guide Lead Form */}
        <div className="space-y-6">
          {/* Quick Stats Results Card */}
          <div className="bg-[#0A2342] text-white rounded-2xl p-6 border-l-4 border-[#C8A44D] shadow-lg space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-300 font-mono">Projections Summation</h4>
            
            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Initial Principal</span>
                <span className="text-xl font-bold text-white">{formatNaira(capital)}</span>
              </div>

              <div className="border-t border-white/10 pt-3">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Appreciated Asset Value</span>
                <span className="text-xl font-bold text-white">{formatNaira(results.breakdown[years - 1]?.value || capital)}</span>
              </div>

              {selectedModel.avgYield > 0 && (
                <div className="border-t border-white/10 pt-3">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Accumulated Rent Earned</span>
                  <span className="text-xl font-bold text-[#C8A44D]">{formatNaira(results.totalRentEarned)}</span>
                </div>
              )}

              <div className="border-t border-white/10 pt-4">
                <span className="text-[10px] text-gray-300 uppercase tracking-wider block font-bold">Total Wealth Portfolio</span>
                <span className="text-3xl font-black text-[#C8A44D] tracking-tight block mt-1">
                  {formatNaira(results.totalWealth)}
                </span>
                <span className="text-emerald-400 text-xs font-semibold flex items-center mt-1">
                  <ArrowUpRight className="h-4 w-4 mr-0.5" />
                  Net Profit: +{formatNaira(results.netProfit)} ({results.roiPercent.toFixed(0)}% ROI)
                </span>
              </div>
            </div>
          </div>

          {/* Lead Generation Form: Free Abuja Investment Guide */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6 space-y-4">
            <div className="flex items-center space-x-1.5 border-b border-gray-100 pb-3">
              <Download className="h-4 w-4 text-[#C8A44D]" />
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Download Free Abuja Investment Guide</h4>
            </div>

            <p className="text-xs text-gray-500 leading-normal">
              Get our comprehensive 2026 Prospectus: <strong>"Top 10 Places to Buy Property in Abuja Safely as a Diaspora Investor"</strong>. Includes active lists of verified AGIS titles.
            </p>

            {isDownloaded ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center animate-fadeIn">
                <span className="text-emerald-600 font-bold text-xs block">Download Proposal Initiated!</span>
                <p className="text-[10px] text-gray-500 mt-1">
                  The PDF has been compiled for your budget tier ({formatNaira(capital)}) and emailed to you. A registered investment executive has been assigned.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDownloadGuide} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={guideName}
                    onChange={(e) => setGuideName(e.target.value)}
                    placeholder="e.g. Chinedu Okafor"
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={guideEmail}
                    onChange={(e) => setGuideEmail(e.target.value)}
                    placeholder="e.g. chinedu@yahoo.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={guidePhone}
                    onChange={(e) => setGuidePhone(e.target.value)}
                    placeholder="e.g. +44 7911 123456"
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#C8A44D] hover:bg-[#b08e3d] text-[#0A2342] font-extrabold text-xs uppercase tracking-wider rounded flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Send Free Investor Guide</span>
                </button>
              </form>
            )}

            <div className="flex items-center justify-center space-x-2 pt-2 border-t border-gray-100 text-[10px] text-gray-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>100% spam-free. We protect your privacy.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
