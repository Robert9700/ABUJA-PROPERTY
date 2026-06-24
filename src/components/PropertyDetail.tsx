import React, { useState } from 'react';
import { 
  ArrowLeft, BedDouble, Bath, Square, MapPin, ShieldCheck, Play, 
  Pause, Check, HelpCircle, PhoneCall, Mail, Calculator, Send
} from 'lucide-react';
import { Property, Lead } from '../types';

interface PropertyDetailProps {
  property: Property;
  onBack: () => void;
  onAddLead: (lead: Omit<Lead, 'id' | 'timestamp' | 'status'>) => void;
  onBookInspectionClick: (propertyTitle: string) => void;
}

export default function PropertyDetail({
  property,
  onBack,
  onAddLead,
  onBookInspectionClick
}: PropertyDetailProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  
  // Mortgage Calculator State
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(18); // Nigerian market rates around 15-25%
  const [loanTerm, setLoanTerm] = useState(20); // Years

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: `Hello, I am highly interested in "${property.title}" located in ${property.location}, Abuja. Please send me further AGIS verification reports and schedule a consultation.`
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Mortgage Logic
  const propertyPrice = property.price;
  const downPaymentAmount = (propertyPrice * downPaymentPercent) / 100;
  const principalLoanAmount = propertyPrice - downPaymentAmount;
  
  const calculateMonthlyPayment = () => {
    const monthlyRate = (interestRate / 100) / 12;
    const totalPayments = loanTerm * 12;
    
    if (monthlyRate === 0) return principalLoanAmount / totalPayments;
    
    const monthlyPayment = 
      (principalLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / 
      (Math.pow(1 + monthlyRate, totalPayments) - 1);
      
    return isNaN(monthlyPayment) ? 0 : monthlyPayment;
  };

  const monthlyPayment = calculateMonthlyPayment();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLead({
      type: 'inquiry',
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      details: `Enquiry on "${property.title}" - Message: ${formData.message}`,
      propertyId: property.id,
      budget: `₦${property.price.toLocaleString()}`
    });
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setFormSubmitted(false);
    }, 4000);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `Hello Abuja Property Hub, I am interested in your property: "${property.title}" listed for ₦${property.price.toLocaleString()} in ${property.location}. Please let me know the inspection availability.`
    );
    window.open(`https://api.whatsapp.com/send?phone=2348000000000&text=${text}`, '_blank');
  };

  const formatCurrency = (val: number) => {
    if (val >= 1000000000) return `₦${(val / 1000000000).toFixed(2)} Billion`;
    if (val >= 1000000) return `₦${(val / 1000000).toFixed(1)} Million`;
    return `₦${val.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-sm font-semibold text-[#0A2342] hover:text-[#C8A44D] mb-6 transition-colors group cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Property Listings</span>
      </button>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Media, Details, Calculator, Map */}
        <div className="lg:col-span-2 space-y-8">
          {/* Photo Gallery & Slider */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 p-3">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900">
              <img
                src={property.images[activeImageIdx]}
                alt={property.title}
                className="w-full h-full object-cover transition-all"
              />

              <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-md shadow-md flex items-center space-x-1">
                <ShieldCheck className="h-4 w-4" />
                <span>AGIS TITLE DEED VERIFIED</span>
              </div>
            </div>

            {/* Thumbnail selector */}
            <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative h-16 w-24 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-colors ${
                    activeImageIdx === idx ? 'border-[#C8A44D]' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Video Tour Simulation */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative shadow-lg">
            <div className="relative z-10 flex flex-col justify-between h-full min-h-64">
              <div>
                <span className="text-[10px] tracking-widest font-mono text-[#C8A44D] uppercase font-bold bg-[#C8A44D]/15 px-2.5 py-1 rounded-md">
                  Simulated Immersive Tour
                </span>
                <h3 className="text-xl font-bold mt-3 text-white">Virtual Video Walkthrough</h3>
                <p className="text-xs text-gray-300 mt-1 max-w-md">
                  Experience a detailed high-fidelity preview of the interior finishes and structural layouts directly.
                </p>
              </div>

              {/* Simulated Video Player */}
              <div className="my-6 relative rounded-xl overflow-hidden bg-black/40 border border-white/10 aspect-video flex items-center justify-center">
                {isVideoPlaying ? (
                  <video
                    src={property.videoUrl}
                    className="w-full h-full object-cover"
                    autoPlay
                    controls
                    onEnded={() => setIsVideoPlaying(false)}
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <img 
                      src={property.images[1] || property.images[0]} 
                      alt="video placeholder" 
                      className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[1px]" 
                    />
                    <div className="absolute inset-0 bg-black/50" />
                    <button
                      onClick={() => setIsVideoPlaying(true)}
                      className="relative bg-[#C8A44D] text-[#0A2342] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Play className="h-6 w-6 fill-current stroke-[3]" />
                    </button>
                    <span className="relative text-xs font-bold text-white mt-3 uppercase tracking-widest">
                      Start Virtual Drone & Interior Tour
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description & Specs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-6">
              <div>
                <span className="text-[#C8A44D] text-xs font-bold uppercase tracking-wider block mb-1">
                  Abuja Districts Elite Portfolio
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                  {property.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1 flex items-center">
                  <MapPin className="h-4 w-4 mr-1 text-[#C8A44D]" />
                  {property.address}
                </p>
              </div>
              <div className="bg-[#0A2342]/5 border border-[#0A2342]/10 rounded-xl px-5 py-3 text-right">
                <span className="text-xs text-gray-400 font-medium block">Asking Price</span>
                <span className="text-2xl font-black text-[#0A2342]">
                  ₦{property.price.toLocaleString()}
                  {property.purpose === 'rent' && <span className="text-sm text-gray-500 font-normal"> / year</span>}
                  {property.purpose === 'short-let' && <span className="text-sm text-gray-500 font-normal"> / night</span>}
                </span>
              </div>
            </div>

            {/* Quick Stats Grid */}
            {property.beds > 0 && (
              <div className="grid grid-cols-3 gap-4 border-b border-gray-100 pb-6 text-center">
                <div className="bg-gray-50/50 rounded-xl p-3.5">
                  <BedDouble className="h-5 w-5 mx-auto text-[#C8A44D] mb-1" />
                  <span className="block text-sm font-bold text-gray-900">{property.beds}</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Bedrooms</span>
                </div>
                <div className="bg-gray-50/50 rounded-xl p-3.5">
                  <Bath className="h-5 w-5 mx-auto text-[#C8A44D] mb-1" />
                  <span className="block text-sm font-bold text-gray-900">{property.baths}</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Bathrooms</span>
                </div>
                <div className="bg-gray-50/50 rounded-xl p-3.5">
                  <Square className="h-5 w-5 mx-auto text-[#C8A44D] mb-1" />
                  <span className="block text-sm font-bold text-gray-900">{property.sqm}</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Sqm Size</span>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-800">Property Description</h4>
              <p className="text-sm text-gray-600 leading-relaxed text-justify">
                {property.description}
              </p>
            </div>

            {/* Premium Features Checklist */}
            <div className="space-y-3 border-t border-gray-100 pt-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-800">Interior & Security Features</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-gray-600">
                    <Check className="h-4 w-4 text-emerald-500 stroke-[3]" />
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Amenities */}
            <div className="space-y-3 border-t border-gray-100 pt-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-800">Nearby Establishments & Convenience</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {property.nearbyAmenities.map((facility, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-gray-600">
                    <MapPin className="h-3.5 w-3.5 text-[#C8A44D]" />
                    <span className="font-medium">{facility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Mortgage Calculator */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">
            <div className="flex items-center space-x-2 border-b border-gray-100 pb-4">
              <Calculator className="h-5 w-5 text-[#C8A44D]" />
              <h3 className="text-lg font-black text-gray-900 tracking-tight">Interactive Naira Mortgage Calculator</h3>
            </div>

            <p className="text-xs text-gray-500">
              Determine your monthly debt service requirement. Real estate in Abuja operates primarily in stable equity models, but mortgage plans are increasingly accessible via top primary mortgage banks.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inputs */}
              <div className="space-y-4">
                {/* Down Payment Percent */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                    <span className="uppercase tracking-wide">Down Payment</span>
                    <span className="text-[#C8A44D]">{downPaymentPercent}% ({formatCurrency(downPaymentAmount)})</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="80"
                    step="5"
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full accent-[#0A2342] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>10% Minimum</span>
                    <span>80% Maximum</span>
                  </div>
                </div>

                {/* Interest Rate */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                    <span className="uppercase tracking-wide">Annual Interest Rate</span>
                    <span className="text-[#C8A44D]">{interestRate}%</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="28"
                    step="1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full accent-[#0A2342] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>8% (Concessionary)</span>
                    <span>28% (Commercial Bank Peak)</span>
                  </div>
                </div>

                {/* Loan Term */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                    <span className="uppercase tracking-wide">Loan Term / Duration</span>
                    <span className="text-[#C8A44D]">{loanTerm} Years</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="5"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(Number(e.target.value))}
                    className="w-full accent-[#0A2342] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>5 Years</span>
                    <span>30 Years max</span>
                  </div>
                </div>
              </div>

              {/* Calculations Output */}
              <div className="bg-[#0A2342] text-white rounded-xl p-5 flex flex-col justify-between border-l-4 border-[#C8A44D] shadow-inner">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#C8A44D]">Calculated Estimations</span>
                  <div className="mt-4">
                    <span className="text-xs text-gray-300 block">Principal Financed:</span>
                    <span className="text-lg font-bold">{formatCurrency(principalLoanAmount)}</span>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-4">
                    <span className="text-xs text-gray-300 block">Monthly Repayment:</span>
                    <span className="text-2xl sm:text-3xl font-black text-[#C8A44D] block mt-0.5 animate-pulse">
                      ₦{monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                    <span className="text-[9px] text-gray-400 block mt-1">
                      *Includes Principal + Interest. Excludes insurance/facility fees.
                    </span>
                  </div>
                </div>

                <div className="mt-4 text-[10px] text-gray-300 bg-white/5 p-2.5 rounded border border-white/5">
                  Note: Interest rates in Nigeria typically range between 15% and 24%. Government-backed NHF mortgages offer single-digit rates under 10% for qualified civil servants.
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Custom Coordinates Map */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-800">Abuja District Map Integration</h4>
            <p className="text-xs text-gray-500">
              Interactive structural location overlay of the property inside the {property.location} neighborhood layout, referencing major central security checkpoints and accessibility points.
            </p>
            <div className="bg-amber-50/40 border border-amber-200/40 rounded-xl p-4 flex flex-col md:flex-row items-center gap-6">
              {/* Map Canvas Layout */}
              <div className="relative w-full md:w-64 h-48 bg-slate-100 rounded-lg border border-gray-200 overflow-hidden flex-shrink-0">
                {/* Simulated Roads Grid */}
                <div className="absolute inset-0 bg-grid opacity-10" />
                <div className="absolute h-1 bg-gray-300 w-full top-1/3 transform -rotate-12" />
                <div className="absolute h-1 bg-gray-300 w-full top-2/3" />
                <div className="absolute w-1 bg-gray-300 h-full left-1/3" />
                <div className="absolute w-1 bg-gray-300 h-full left-2/3" />
                
                {/* Central Ring Road */}
                <div className="absolute border-4 border-gray-200/60 rounded-full h-32 w-32 top-8 left-8" />

                {/* Property Marker Pin */}
                <div 
                  className="absolute p-1 bg-[#0A2342] text-[#C8A44D] rounded-full shadow-lg border-2 border-white animate-bounce"
                  style={{ left: `${property.coordinates.x}%`, top: `${property.coordinates.y}%` }}
                >
                  <MapPin className="h-4 w-4" />
                </div>

                {/* Outer Markers */}
                <span className="absolute text-[8px] bg-white/80 border text-gray-500 px-1 rounded top-4 left-6">Gana St</span>
                <span className="absolute text-[8px] bg-white/80 border text-gray-500 px-1 rounded bottom-6 right-8">AGIS Office</span>
                <span className="absolute text-[8px] bg-emerald-500 text-white font-bold px-1 rounded top-12 right-2 flex items-center space-x-0.5">
                  <span>DSS Guard Post</span>
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-400 block" />
                  <span className="text-xs font-bold text-gray-700">Security Zone Rating: {property.securityLevel.toUpperCase()}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  The neighborhood map outlines immediate links to the presidential buffer zones. Excellent emergency access with armed civilian response coordination networks.
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-gray-100 rounded text-[9px] text-gray-500 font-medium">9.8/10 Road Tarring</span>
                  <span className="px-2 py-1 bg-gray-100 rounded text-[9px] text-gray-500 font-medium">10 Min to CBD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Lead Capture Forms & Direct WhatsApp CTAs */}
        <div className="space-y-6">
          {/* Quick Action Box */}
          <div className="bg-white rounded-2xl shadow-lg border-t-4 border-[#C8A44D] p-6 space-y-4">
            <h3 className="text-base font-bold text-gray-900 uppercase tracking-tight">Direct Client Desk</h3>
            <p className="text-xs text-gray-500 leading-normal">
              Skip traditional queues. Connect directly to our AGIS-accredited Abuja corporate property representatives.
            </p>

            <button
              onClick={handleWhatsAppShare}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-md"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 2c-5.502 0-9.973 4.471-9.973 9.973 0 1.761.458 3.414 1.258 4.864l-1.336 4.887 5.003-1.312a9.924 9.924 0 004.916 1.3c5.501 0 9.972-4.47 9.972-9.973S17.531 2 12.031 2zm6.273 14.167c-.258.728-1.29 1.41-1.782 1.488-.344.055-.838.163-2.39-.472-1.986-.81-3.232-2.831-3.33-2.966-.099-.133-.807-.945-.807-1.802 0-.858.45-1.278.61-1.442.16-.164.354-.205.472-.205s.236-.001.338.005c.107.006.252-.041.393.298.144.348.491 1.2.534 1.287.043.089.072.191.013.307-.058.117-.089.191-.177.293-.089.103-.187.23-.267.31-.089.088-.182.185-.078.363.104.179.463.764.992 1.236.682.608 1.254.796 1.429.873.177.078.28.064.385-.058.105-.121.452-.524.573-.703.12-.178.241-.149.402-.089.162.06.1.48 1.223.957.121.051.157.172.193.252s-.012.793-.27 1.52z"/>
              </svg>
              <span>Instant WhatsApp Inquiry</span>
            </button>

            <button
              onClick={() => onBookInspectionClick(property.title)}
              className="w-full py-3 bg-[#0A2342] hover:bg-[#153a63] text-white font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Book Virtual/Live Inspection</span>
            </button>
          </div>

          {/* Inquiry Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 space-y-4">
            <div className="flex items-center space-x-1.5 border-b border-gray-100 pb-3">
              <Mail className="h-4 w-4 text-[#C8A44D]" />
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Secure Property Inquiry</h3>
            </div>

            {formSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center animate-fadeIn">
                <span className="text-emerald-600 font-bold text-xs block">Thank You! Enquiry Received.</span>
                <p className="text-[10px] text-gray-500 mt-1">
                  Our AGIS compliance verification desk will contact you via phone or email in under 15 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Kolawole Adeleke"
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. adeleke@gmail.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +234 803 123 4567"
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Inquiry Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#C8A44D] hover:bg-[#b08e3d] text-[#0A2342] font-extrabold text-xs uppercase tracking-wider rounded flex items-center justify-center space-x-2 transition-all shadow cursor-pointer hover:shadow-md"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit Inquiry Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
