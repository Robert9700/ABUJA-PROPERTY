import React, { useState, useEffect } from 'react';
import { 
  Building2, Landmark, CheckCircle, Users, Milestone, Award, ShieldAlert, 
  MapPin, Phone, Mail, Clock, Calendar, ChevronRight, BookOpen, Send, Upload,
  HelpCircle, Sparkles, Filter, User, BadgeAlert, AlertCircle, Sparkle, ArrowLeft
} from 'lucide-react';

import { Property, Lead, Neighborhood, BlogPost } from './types';
import { properties, neighborhoods, blogPosts } from './data';

// Component Imports
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PropertyCard from './components/PropertyCard';
import PropertyDetail from './components/PropertyDetail';
import InvestmentCalculator from './components/InvestmentCalculator';
import AreaGuide from './components/AreaGuide';
import LeadDashboard from './components/LeadDashboard';
import PopUpOffers from './components/PopUpOffers';

// Local storage seed leads
const DEFAULT_LEADS: Lead[] = [
  {
    id: 'lead-1',
    type: 'inquiry',
    name: 'Engr. Aliyu Musa',
    email: 'aliyu.musa@nnpcgroup.com',
    phone: '+234 803 555 1234',
    details: 'Enquiry on "Imperial Maitama Contemporary Villa" - Requested AGIS Title search documents.',
    timestamp: '2026-06-24T08:12:00Z',
    propertyId: 'prop-2',
    budget: '₦1.2 Billion',
    status: 'qualified'
  },
  {
    id: 'lead-2',
    type: 'inspection',
    name: 'Dr. Elizabeth Williams',
    email: 'e.williams@houstonmedical.org',
    phone: '+1 713 555 9876',
    details: 'Diaspora Inspection Booking for "The Crown Jewel Mansion" in Asokoro. Requested Virtual Live WhatsApp Video Tour.',
    timestamp: '2026-06-23T19:45:00Z',
    propertyId: 'prop-1',
    budget: '₦850 Million',
    status: 'contacted'
  },
  {
    id: 'lead-3',
    type: 'sell_listing',
    name: 'Chief Obinna Okoye',
    email: 'okoye_holdings@gmail.com',
    phone: '+234 812 777 8888',
    details: 'Landlord submission: 4-Bedroom modern luxury terrace in Guzape Hills. Target pricing: ₦220 Million.',
    timestamp: '2026-06-23T14:30:00Z',
    propertyId: undefined,
    budget: '₦220 Million',
    status: 'new'
  },
  {
    id: 'lead-4',
    type: 'guide_download',
    name: 'Fatima Bello',
    email: 'fatima.bello@cbn.gov.ng',
    phone: '+234 905 111 2222',
    details: 'Downloaded Prospectus. Modeled Class: Short-Let Apartments, Budget Tier: ₦100M.',
    timestamp: '2026-06-24T02:05:00Z',
    propertyId: undefined,
    budget: '₦100 Million',
    status: 'new'
  }
];

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [openAdmin, setOpenAdmin] = useState<boolean>(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  
  // Blog Reader state
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  // Search Filters
  const [searchFilters, setSearchFilters] = useState({
    location: '',
    type: '',
    budget: '',
    purpose: 'buy' // buy | rent | short-let
  });

  // Advanced listings filtering sidebar state
  const [listFilters, setListFilters] = useState({
    beds: '',
    baths: '',
    priceMax: '',
    district: '',
    type: '',
    keywords: ''
  });

  // Load leads from LocalStorage
  useEffect(() => {
    const savedLeads = localStorage.getItem('abuja_leads_db');
    if (savedLeads) {
      try {
        setLeads(JSON.parse(savedLeads));
      } catch (e) {
        setLeads(DEFAULT_LEADS);
      }
    } else {
      setLeads(DEFAULT_LEADS);
      localStorage.setItem('abuja_leads_db', JSON.stringify(DEFAULT_LEADS));
    }
  }, []);

  // Sync leads back to LocalStorage
  const syncLeads = (updatedLeads: Lead[]) => {
    setLeads(updatedLeads);
    localStorage.setItem('abuja_leads_db', JSON.stringify(updatedLeads));
  };

  // Lead capture handler
  const handleAddLead = (leadData: Omit<Lead, 'id' | 'timestamp' | 'status'>) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'new'
    };
    const updated = [newLead, ...leads];
    syncLeads(updated);
  };

  // Lead status updater
  const handleUpdateLeadStatus = (id: string, status: Lead['status']) => {
    const updated = leads.map((l) => (l.id === id ? { ...l, status } : l));
    syncLeads(updated);
  };

  // Clear leads to reset simulation
  const handleClearLeads = () => {
    if (window.confirm('Do you want to reset the CRM database back to default demonstration leads?')) {
      syncLeads(DEFAULT_LEADS);
    }
  };

  // Hero Search trigger (transitions to listings page)
  const handleHeroSearch = (filters: { location: string; type: string; budget: string; purpose: string }) => {
    setSearchFilters(filters);
    
    // Auto-prefill the listFilters
    setListFilters((prev) => ({
      ...prev,
      district: filters.location,
      type: filters.type,
      priceMax: filters.budget === 'under-50m' ? '50000000' 
                : filters.budget === '50m-200m' ? '200000000'
                : filters.budget === '200m-500m' ? '500000000'
                : filters.budget === '500m-1b' ? '1000000000'
                : ''
    }));

    // Switch view
    setSelectedPropertyId(null);
    if (filters.purpose === 'buy') {
      setActivePage('buy');
    } else {
      setActivePage('rent'); // also handles short-let
    }
  };

  // Property Listing filter logic
  const getFilteredProperties = (purpose: 'buy' | 'rent' | 'short-let') => {
    return properties.filter((p) => {
      // Base purpose filter
      // (Buy page lists 'buy', Rent page lists 'rent' or 'short-let')
      if (purpose === 'buy' && p.purpose !== 'buy') return false;
      if (purpose === 'rent' && p.purpose === 'buy') return false;

      // Advanced sidebar filters
      if (listFilters.beds && p.beds !== Number(listFilters.beds)) return false;
      if (listFilters.baths && p.baths !== Number(listFilters.baths)) return false;
      if (listFilters.district && p.location !== listFilters.district) return false;
      if (listFilters.type && p.type !== listFilters.type) return false;
      if (listFilters.priceMax && p.price > Number(listFilters.priceMax)) return false;
      
      if (listFilters.keywords) {
        const text = `${p.title} ${p.description} ${p.address}`.toLowerCase();
        if (!text.includes(listFilters.keywords.toLowerCase())) return false;
      }

      return true;
    });
  };

  // Inspection direct prefill trigger
  const [inspectionPrefillProperty, setInspectionPrefillProperty] = useState('');
  const handleBookInspectionTrigger = (propertyTitle: string) => {
    setInspectionPrefillProperty(propertyTitle);
    setActivePage('book-inspection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sell Property state uploader simulation
  const [sellForm, setSellForm] = useState({
    landlordName: '',
    email: '',
    phone: '',
    district: 'Maitama',
    type: 'villa',
    beds: '4',
    price: '',
    description: '',
  });
  const [sellSuccess, setSellSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleSellSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAddLead({
      type: 'sell_listing',
      name: sellForm.landlordName,
      email: sellForm.email,
      phone: sellForm.phone,
      details: `Landlord submission: ${sellForm.beds}-Bed ${sellForm.type} in ${sellForm.district}. Asking: ₦${Number(sellForm.price).toLocaleString()}. Description: ${sellForm.description}`,
      budget: `₦${Number(sellForm.price).toLocaleString()}`
    });
    setSellSuccess(true);
    setUploadedFile(null);
    setTimeout(() => {
      setSellForm({
        landlordName: '',
        email: '',
        phone: '',
        district: 'Maitama',
        type: 'villa',
        beds: '4',
        price: '',
        description: '',
      });
      setSellSuccess(false);
    }, 5000);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0].name);
    }
  };

  // Contact Us state
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAddLead({
      type: 'inquiry',
      name: contactForm.name,
      email: contactForm.email,
      phone: contactForm.phone,
      details: `Contact Us Page submission: ${contactForm.message}`,
      budget: 'N/A'
    });
    setContactSuccess(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', phone: '', message: '' });
      setContactSuccess(false);
    }, 4000);
  };

  // Book Inspection state
  const [inspectionForm, setInspectionForm] = useState({
    name: '',
    email: '',
    phone: '',
    propertyTitle: '',
    date: '',
    timeSlot: 'Morning (9AM - 12PM)',
    inspectionType: 'virtual_live' // virtual_live | physical
  });
  const [inspectionSuccess, setInspectionSuccess] = useState(false);

  const handleInspectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAddLead({
      type: 'inspection',
      name: inspectionForm.name,
      email: inspectionForm.email,
      phone: inspectionForm.phone,
      details: `Inspection Booking: [${inspectionForm.inspectionType.toUpperCase()}] on "${inspectionForm.propertyTitle || 'Selected Property'}" scheduled for ${inspectionForm.date} [Slot: ${inspectionForm.timeSlot}]`,
      budget: 'N/A'
    });
    setInspectionSuccess(true);
    setTimeout(() => {
      setInspectionForm({
        name: '',
        email: '',
        phone: '',
        propertyTitle: '',
        date: '',
        timeSlot: 'Morning (9AM - 12PM)',
        inspectionType: 'virtual_live'
      });
      setInspectionSuccess(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-[#222222] font-sans antialiased flex flex-col justify-between">
      
      {/* Navbar component */}
      <Navbar 
        activePage={activePage} 
        setActivePage={(page) => {
          setActivePage(page);
          setSelectedPropertyId(null);
          setSelectedBlogId(null);
        }}
        openAdmin={openAdmin}
        setOpenAdmin={setOpenAdmin}
        leadCount={leads.filter(l => l.status === 'new').length}
      />

      {/* Main body viewport */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Real-time CRM Lead dashboard wrapper */}
          {openAdmin && (
            <LeadDashboard 
              leads={leads}
              onUpdateStatus={handleUpdateLeadStatus}
              onClearLeads={handleClearLeads}
              onClose={() => setOpenAdmin(false)}
            />
          )}
        </div>

        {/* 1. HOMEPAGE VIEW */}
        {activePage === 'home' && !selectedPropertyId && (
          <div className="space-y-20 pb-20">
            {/* Hero & Search engine */}
            <HeroSection 
              onSearch={handleHeroSearch}
              onBrowseProperties={() => {
                setActivePage('buy');
                setSelectedPropertyId(null);
              }}
              onScheduleInspection={() => {
                setInspectionPrefillProperty('');
                setActivePage('book-inspection');
              }}
            />

            {/* Trust Badges Ribbon */}
            <section className="bg-white border-y border-gray-100 py-8 shadow-inner">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center items-center divide-x divide-gray-100">
                  <div className="space-y-1">
                    <span className="text-emerald-600 font-extrabold text-sm sm:text-base block flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 mr-1 text-emerald-500 stroke-[3]" />
                      CAC REGISTERED
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">RC 1928374 Clearance</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[#0A2342] font-extrabold text-sm sm:text-base block">VERIFIED AGENTS</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">100% AGIS Checked Title</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[#0A2342] font-extrabold text-sm sm:text-base block">SECURE ESCROW</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Anti-Scam Guaranty</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[#0A2342] font-extrabold text-sm sm:text-base block">500+ CLIENTS</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Happy Diaspora Homes</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[#C8A44D] font-extrabold text-sm sm:text-base block">1000+ PROPERTIES</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Abuja-Wide Listings</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Properties Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200/60 pb-6">
                <div>
                  <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block mb-1">Acreage Excellence</span>
                  <h2 className="text-3xl font-extrabold text-[#0A2342] tracking-tight border-l-4 border-[#C8A44D] pl-4 font-display">Featured Abuja Collections</h2>
                  <p className="text-xs text-gray-500 mt-2 max-w-xl">
                    Hand-picked verified luxury homes, apartments, and land banking opportunities inside Abuja’s secure residential corridors.
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setActivePage('buy');
                    setSelectedPropertyId(null);
                  }} 
                  className="text-[#0A2342] hover:text-[#C8A44D] font-bold text-xs uppercase tracking-wider transition-colors underline cursor-pointer whitespace-nowrap self-start md:self-end"
                >
                  View All Listings
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.slice(0, 6).map((property) => (
                  <PropertyCard 
                    key={property.id} 
                    property={property} 
                    onSelect={(id) => setSelectedPropertyId(id)}
                  />
                ))}
              </div>
            </section>

            {/* Abuja Areas Page quick previews */}
            <section className="bg-gray-50 py-16 border-y border-gray-200/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-200/50 pb-6">
                  <div>
                    <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block mb-1">Infrastructure Focus</span>
                    <h2 className="text-3xl font-extrabold text-[#0A2342] tracking-tight border-l-4 border-[#C8A44D] pl-4 font-display">Explore Abuja Districts</h2>
                    <p className="text-xs text-gray-500 mt-2">
                      Inspect schools, hospitals, security parameters, and road tarring ratios district by district.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage('locations')}
                    className="px-6 py-3 bg-[#0A2342] hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer whitespace-nowrap"
                  >
                    View All Abuja Neighborhoods
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {neighborhoods.slice(0, 4).map((n) => (
                    <div 
                      key={n.id} 
                      onClick={() => {
                        setActivePage('locations');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden cursor-pointer group hover:-translate-y-1 transition-all"
                    >
                      <div className="h-40 bg-gray-200 overflow-hidden relative">
                        <img src={n.image} alt={n.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-black/40" />
                        <span className="absolute bottom-3 left-4 text-white font-black text-lg">{n.name}</span>
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="flex justify-between text-[11px] font-semibold text-gray-500">
                          <span>Buy Avg:</span>
                          <span className="text-gray-900 font-bold">{n.avgPriceBuy.split(' - ')[0]}</span>
                        </div>
                        <div className="flex justify-between text-[11px] font-semibold text-[#0A2342] border-t border-gray-50 pt-2">
                          <span>Security:</span>
                          <span className="text-emerald-600 font-bold">{n.securityLevel}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Investment Opportunities Highlight Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="border-b border-gray-200/60 pb-6">
                <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block mb-1">Passive Capital Yields</span>
                <h2 className="text-3xl font-extrabold text-[#0A2342] tracking-tight border-l-4 border-[#C8A44D] pl-4 font-display">Asset Investment Portfolios</h2>
                <p className="text-xs text-gray-500 mt-2 max-w-xl">
                  Abuja offers diverse property asset avenues. Click below to use our high-fidelity ROI projection calculator.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Luxury Homes', desc: 'Secure diplomatic embassy rentals inside Maitama or Asokoro.' },
                  { title: 'Student Housing', desc: 'Dense student hostelry and professional shared block letting.' },
                  { title: 'Short-let Apartments', desc: 'Premium furnished rooms with 15%+ active daily cash-flow yield.' },
                  { title: 'Land Banking Plot', desc: 'Capital appreciation on raw dry land schemes inside Lugbe corridor.' },
                  { title: 'Commercial Assets', desc: 'Highly secure office block complexes and retail shopping centers.' },
                  { title: 'Smart Gated Estates', desc: 'Off-plan purchases in integrated tech-forward communities.' }
                ].map((opp, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => {
                      setActivePage('investment');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:border-[#C8A44D] transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="bg-[#0A2342]/5 text-[#0A2342] h-10 w-10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#0A2342] group-hover:text-white transition-colors">
                        <Sparkle className="h-5 w-5" />
                      </div>
                      <h3 className="font-extrabold text-gray-900 text-base mb-2">{opp.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed">{opp.desc}</p>
                    </div>
                    <span className="text-xs font-bold text-[#C8A44D] mt-4 block group-hover:translate-x-1 transition-transform">
                      Check Projections &rarr;
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Statistics Section */}
            <section className="bg-[#0A2342] text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                  <div className="space-y-1">
                    <span className="text-3xl sm:text-4xl font-black text-[#C8A44D] block font-mono">₦25 Billion+</span>
                    <span className="text-xs text-gray-300 font-semibold uppercase tracking-wider block">Property Transactions</span>
                  </div>
                  <div className="space-y-1 border-t md:border-t-0 border-white/10 pt-6 md:pt-0">
                    <span className="text-3xl sm:text-4xl font-black text-[#C8A44D] block font-mono">1,000+</span>
                    <span className="text-xs text-gray-300 font-semibold uppercase tracking-wider block">Properties Listed</span>
                  </div>
                  <div className="space-y-1 border-t md:border-t-0 border-white/10 pt-6 md:pt-0">
                    <span className="text-3xl sm:text-4xl font-black text-[#C8A44D] block font-mono">500+</span>
                    <span className="text-xs text-gray-300 font-semibold uppercase tracking-wider block">Happy Clients</span>
                  </div>
                  <div className="space-y-1 border-t md:border-t-0 border-white/10 pt-6 md:pt-0">
                    <span className="text-3xl sm:text-4xl font-black text-[#C8A44D] block font-mono">12+</span>
                    <span className="text-xs text-gray-300 font-semibold uppercase tracking-wider block">Years Experience</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="border-b border-gray-200/60 pb-6">
                <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block mb-1">Client Diaries</span>
                <h2 className="text-3xl font-extrabold text-[#0A2342] tracking-tight border-l-4 border-[#C8A44D] pl-4 font-display">What Our Clients Say</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    name: 'Kolawole Adeleke',
                    loc: 'London, UK (Diaspora Buyer)',
                    text: '“I was highly skeptical about buying a duplex in Maitama from London. Abuja Property Hub conducted complete AGIS title searches, sent live video walk-throughs, and secured the escrow safely. Absolute peace of mind.”',
                    stars: 5
                  },
                  {
                    name: 'Amara Nwachukwu',
                    loc: 'Asokoro, Abuja',
                    text: '“The interactive mortgage calculations and direct link to licensed agents allowed us to purchase our dream villa inside a maximum security zone without any agency markups or hidden fees. Excellent desk.”',
                    stars: 5
                  },
                  {
                    name: 'Ibrahim El-Amin',
                    loc: 'Kano, Nigeria (Investor)',
                    text: '“We transitioned our investment portfolio into Wuse II short-lets following their ROI model. Annual yields have surpassed 16% due to high occupancies. Best real estate consulting team in Abuja.”',
                    stars: 5
                  }
                ].map((test, i) => (
                  <div key={i} className="bg-white rounded-xl shadow border border-gray-100 p-6 space-y-4">
                    <div className="flex text-amber-400">
                      {Array.from({ length: test.stars }).map((_, s) => (
                        <span key={s} className="text-lg">&#9733;</span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-600 italic leading-relaxed">{test.text}</p>
                    <div className="border-t border-gray-50 pt-3">
                      <span className="font-bold text-gray-900 text-xs block">{test.name}</span>
                      <span className="text-[10px] text-gray-400 font-semibold block">{test.loc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* 2. BUY PROPERTY LISTINGS VIEW */}
        {activePage === 'buy' && !selectedPropertyId && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="border-b border-gray-200 pb-5">
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Verified Abuja Properties For Sale</h1>
              <p className="text-sm text-gray-500 mt-1">Browse and filter our database of AGIS-audited luxury estates and development schemes.</p>
            </div>

            {/* Filters & Grid Wrapper */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar Filters */}
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 space-y-5 h-fit">
                <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
                  <Filter className="h-4 w-4 text-[#C8A44D]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-900">Refine Search</span>
                </div>

                <div className="space-y-4">
                  {/* Keywords */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wide mb-1.5">Keywords</label>
                    <input
                      type="text"
                      value={listFilters.keywords}
                      onChange={(e) => setListFilters({ ...listFilters, keywords: e.target.value })}
                      placeholder="e.g. Pool, Elevator, Smart"
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                    />
                  </div>

                  {/* District select */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wide mb-1.5">Abuja District</label>
                    <select
                      value={listFilters.district}
                      onChange={(e) => setListFilters({ ...listFilters, district: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                    >
                      <option value="">All Districts</option>
                      {neighborhoods.map(n => <option key={n.id} value={n.name}>{n.name}</option>)}
                    </select>
                  </div>

                  {/* Property type */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wide mb-1.5">Property Type</label>
                    <select
                      value={listFilters.type}
                      onChange={(e) => setListFilters({ ...listFilters, type: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                    >
                      <option value="">All Types</option>
                      <option value="mansion">Luxury Mansion</option>
                      <option value="villa">Contemporary Villa</option>
                      <option value="penthouse">Skyview Penthouse</option>
                      <option value="terrace">Terrace Duplex</option>
                      <option value="apartment">Serviced Apartment</option>
                      <option value="land">Land Plot</option>
                    </select>
                  </div>

                  {/* Beds */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wide mb-1.5">Bedrooms</label>
                    <select
                      value={listFilters.beds}
                      onChange={(e) => setListFilters({ ...listFilters, beds: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                    >
                      <option value="">Any Beds</option>
                      <option value="2">2 Bedrooms</option>
                      <option value="3">3 Bedrooms</option>
                      <option value="4">4 Bedrooms</option>
                      <option value="5">5 Bedrooms</option>
                      <option value="6">6+ Bedrooms</option>
                    </select>
                  </div>

                  {/* Max budget */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wide mb-1.5">Max Budget</label>
                    <select
                      value={listFilters.priceMax}
                      onChange={(e) => setListFilters({ ...listFilters, priceMax: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                    >
                      <option value="">No Max</option>
                      <option value="50000000">₦50 Million</option>
                      <option value="200000000">₦200 Million</option>
                      <option value="500000000">₦500 Million</option>
                      <option value="1000000000">₦1 Billion</option>
                    </select>
                  </div>

                  <button
                    onClick={() => setListFilters({ beds: '', baths: '', priceMax: '', district: '', type: '', keywords: '' })}
                    className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold uppercase tracking-widest rounded transition-colors cursor-pointer"
                  >
                    Clear Filter
                  </button>
                </div>
              </div>

              {/* Grid listings */}
              <div className="lg:col-span-3">
                {getFilteredProperties('buy').length === 0 ? (
                  <div className="bg-white rounded-xl border border-gray-100 p-12 text-center shadow-xs">
                    <Building2 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <span className="font-bold text-gray-900 text-base block">No Matching Properties Found</span>
                    <p className="text-xs text-gray-500 mt-1">Adjust your filters or type keyword combinations.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {getFilteredProperties('buy').map((p) => (
                      <PropertyCard 
                        key={p.id} 
                        property={p} 
                        onSelect={(id) => setSelectedPropertyId(id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 3. RENT / LEASE / SHORT-LET LISTINGS VIEW */}
        {activePage === 'rent' && !selectedPropertyId && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="border-b border-gray-200 pb-5">
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Abuja Serviced Lettings & Short-Lets</h1>
              <p className="text-sm text-gray-500 mt-1">Browse executive suites, commercial leases, and beautifully serviced temporary layouts.</p>
            </div>

            {/* Filters & Grid Wrapper */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar Filters */}
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 space-y-5 h-fit">
                <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
                  <Filter className="h-4 w-4 text-[#C8A44D]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-900">Refine Search</span>
                </div>

                <div className="space-y-4">
                  {/* Keywords */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wide mb-1.5">Keywords</label>
                    <input
                      type="text"
                      value={listFilters.keywords}
                      onChange={(e) => setListFilters({ ...listFilters, keywords: e.target.value })}
                      placeholder="e.g. Lake, Wi-fi, Gym"
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                    />
                  </div>

                  {/* District select */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wide mb-1.5">Abuja District</label>
                    <select
                      value={listFilters.district}
                      onChange={(e) => setListFilters({ ...listFilters, district: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                    >
                      <option value="">All Districts</option>
                      {neighborhoods.map(n => <option key={n.id} value={n.name}>{n.name}</option>)}
                    </select>
                  </div>

                  {/* Property type */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wide mb-1.5">Property Type</label>
                    <select
                      value={listFilters.type}
                      onChange={(e) => setListFilters({ ...listFilters, type: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                    >
                      <option value="">All Types</option>
                      <option value="penthouse">Skyview Penthouse</option>
                      <option value="apartment">Serviced Apartment</option>
                    </select>
                  </div>

                  <button
                    onClick={() => setListFilters({ beds: '', baths: '', priceMax: '', district: '', type: '', keywords: '' })}
                    className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold uppercase tracking-widest rounded transition-colors cursor-pointer"
                  >
                    Clear Filter
                  </button>
                </div>
              </div>

              {/* Grid listings */}
              <div className="lg:col-span-3">
                {getFilteredProperties('rent').length === 0 ? (
                  <div className="bg-white rounded-xl border border-gray-100 p-12 text-center shadow-xs">
                    <Building2 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <span className="font-bold text-gray-900 text-base block">No Matching Lettings Found</span>
                    <p className="text-xs text-gray-500 mt-1">Adjust your filters or type keyword combinations.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {getFilteredProperties('rent').map((p) => (
                      <PropertyCard 
                        key={p.id} 
                        property={p} 
                        onSelect={(id) => setSelectedPropertyId(id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 4. INDIVIDUAL PROPERTY DETAILS VIEWS */}
        {selectedPropertyId && (
          <PropertyDetail 
            property={properties.find(p => p.id === selectedPropertyId)!}
            onBack={() => setSelectedPropertyId(null)}
            onAddLead={handleAddLead}
            onBookInspectionClick={handleBookInspectionTrigger}
          />
        )}

        {/* 5. ABUJA LOCATIONS ENTIRE DIRECTORY VIEW */}
        {activePage === 'locations' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AreaGuide />
          </div>
        )}

        {/* 6. PROPERTY INVESTMENT & ROI VIEW */}
        {activePage === 'investment' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <InvestmentCalculator onAddLead={handleAddLead} />
          </div>
        )}

        {/* 7. SELL PROPERTY LANDLORD FORM VIEW */}
        {activePage === 'sell' && (
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block">Landlord Desk</span>
              <h1 className="text-3xl font-black text-[#0A2342] tracking-tight">List Your Property in Abuja</h1>
              <p className="text-sm text-gray-500 max-w-lg mx-auto">
                Attract vetted local buyers and high-net-worth diaspora investors. We perform exhaustive AGIS compliance checks and secure escrow transactions.
              </p>
            </div>

            {sellSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center animate-fadeIn space-y-4 shadow-sm">
                <div className="bg-emerald-100 text-emerald-600 h-14 w-14 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-8 w-8 stroke-[2.5]" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Landlord Proposal Lodged Successfully!</h2>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Your listing data has been registered securely. Our compliance desk will execute a preliminary AGIS deed search and schedule a phone consultation in under 15 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSellSubmit} className="bg-white border border-gray-100 shadow-xl rounded-2xl p-6 sm:p-8 space-y-6">
                
                {/* Section 1 */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">1. Landlord Contact Identity</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={sellForm.landlordName}
                        onChange={(e) => setSellForm({ ...sellForm, landlordName: e.target.value })}
                        placeholder="e.g. Chief Obinna Okoye"
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={sellForm.email}
                        onChange={(e) => setSellForm({ ...sellForm, email: e.target.value })}
                        placeholder="e.g. okoye@holdings.com"
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Phone Number (WhatsApp Preferred)</label>
                      <input
                        type="tel"
                        required
                        value={sellForm.phone}
                        onChange={(e) => setSellForm({ ...sellForm, phone: e.target.value })}
                        placeholder="e.g. +234 812 777 8888"
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2 */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">2. Property Technical Specifications</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Abuja District</label>
                      <select
                        value={sellForm.district}
                        onChange={(e) => setSellForm({ ...sellForm, district: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                      >
                        {neighborhoods.map(n => <option key={n.id} value={n.name}>{n.name}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Property Class</label>
                      <select
                        value={sellForm.type}
                        onChange={(e) => setSellForm({ ...sellForm, type: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                      >
                        <option value="mansion">Luxury Mansion</option>
                        <option value="villa">Contemporary Villa</option>
                        <option value="penthouse">Skyview Penthouse</option>
                        <option value="terrace">Terrace Duplex</option>
                        <option value="apartment">Serviced Apartment</option>
                        <option value="land">Land Plot</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Bedrooms</label>
                      <select
                        value={sellForm.beds}
                        onChange={(e) => setSellForm({ ...sellForm, beds: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                      >
                        <option value="0">Land Plot (0 Beds)</option>
                        <option value="2">2 Bedrooms</option>
                        <option value="3">3 Bedrooms</option>
                        <option value="4">4 Bedrooms</option>
                        <option value="5">5 Bedrooms</option>
                        <option value="6">6+ Bedrooms</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Target Asking Price (₦)</label>
                      <input
                        type="number"
                        required
                        value={sellForm.price}
                        onChange={(e) => setSellForm({ ...sellForm, price: e.target.value })}
                        placeholder="e.g. 220000000"
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Detailed Description & Features</label>
                    <textarea
                      rows={4}
                      required
                      value={sellForm.description}
                      onChange={(e) => setSellForm({ ...sellForm, description: e.target.value })}
                      placeholder="Specify key parameters: e.g. bulletproof entry, solar backup capacity, swimming pool, AGIS file number, C-of-O availability."
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none leading-relaxed"
                    />
                  </div>
                </div>

                {/* Section 3: File Uploader */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">3. Upload Photos & Title Deed Reports</h3>
                  
                  <div 
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                      dragActive ? 'border-[#C8A44D] bg-[#C8A44D]/5' : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    {uploadedFile ? (
                      <span className="text-emerald-600 font-bold text-xs block">File Loaded: {uploadedFile}</span>
                    ) : (
                      <>
                        <span className="text-xs font-bold text-gray-700 block">Drag & Drop Property files here</span>
                        <span className="text-[10px] text-gray-400 block mt-1">Accepts PNG, JPG, or PDF Deed scans (Max 15MB)</span>
                        <input
                          type="file"
                          id="file-upload-input"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              setUploadedFile(e.target.files[0].name);
                            }
                          }}
                        />
                        <label 
                          htmlFor="file-upload-input"
                          className="mt-3 inline-block px-4 py-2 bg-white hover:bg-gray-100 text-[#0A2342] border border-gray-200 rounded text-[10px] font-bold uppercase cursor-pointer"
                        >
                          Choose Local Files
                        </label>
                      </>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0A2342] hover:bg-[#13375e] text-white font-bold uppercase tracking-wider text-xs rounded-xl shadow-md cursor-pointer"
                >
                  List My Abuja Property Now
                </button>
              </form>
            )}
          </div>
        )}

        {/* 8. ABOUT US VIEW */}
        {activePage === 'about' && (
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
            <div className="text-center space-y-2">
              <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block">Our Integrity Seal</span>
              <h1 className="text-3xl font-black text-[#0A2342] tracking-tight">About Abuja Property Hub</h1>
              <p className="text-sm text-gray-500 max-w-lg mx-auto">
                We are a Corporate Affairs Commission (CAC) registered elite real estate syndicate specializing in secured, scam-free transactions for Abuja residents and diaspora Nigerians.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white border border-gray-100 shadow rounded-2xl p-6 sm:p-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900 leading-tight">Protecting Your Real Estate Capital</h3>
                <p className="text-xs text-gray-600 leading-relaxed text-justify">
                  Abuja’s land tenure operates under unique federal statutory laws overseen by the Federal Capital Development Authority (FCDA). Purchasing real estate can be hazardous without comprehensive, independent legal oversight and title searches.
                </p>
                <p className="text-xs text-gray-600 leading-relaxed text-justify">
                  Abuja Property Hub operates an independent compliance desk. Every duplex, penthouse, and land lot in our catalogue has undergone full AGIS title audit, verifying the registry details and removing any risk of double-allocation or ownership disputes.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Core Credentials</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-2.5">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-gray-900 block">CAC Registered Entity</span>
                      <span className="text-[10px] text-gray-500 block font-medium">Fully corporate structured (RC 1928374). All payments flow through audited client accounts.</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2.5 border-t border-gray-100 pt-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-gray-900 block">AGIS Title Verifications</span>
                      <span className="text-[10px] text-gray-500 block font-medium">Direct verification lines at Abuja Geographic Information Systems for instant title confirmation.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Diaspora guide banner */}
            <div className="bg-[#0A2342] text-white rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden border-b-4 border-[#C8A44D]">
              <h3 className="text-lg font-black tracking-tight flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-[#C8A44D] animate-pulse" />
                <span>The Diaspora Safe-Purchase Pipeline</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 text-center text-xs">
                <div className="space-y-2">
                  <div className="bg-white/10 h-10 w-10 rounded-full flex items-center justify-center mx-auto text-[#C8A44D] font-bold text-sm">1</div>
                  <span className="font-bold text-white block">Property Select</span>
                  <p className="text-[10px] text-gray-300">Browse fully vetted, pre-searched Abuja listings.</p>
                </div>
                <div className="space-y-2">
                  <div className="bg-white/10 h-10 w-10 rounded-full flex items-center justify-center mx-auto text-[#C8A44D] font-bold text-sm">2</div>
                  <span className="font-bold text-white block">Virtual Tour</span>
                  <p className="text-[10px] text-gray-300">Live walk-throughs and detailed structural surveys.</p>
                </div>
                <div className="space-y-2">
                  <div className="bg-white/10 h-10 w-10 rounded-full flex items-center justify-center mx-auto text-[#C8A44D] font-bold text-sm">3</div>
                  <span className="font-bold text-white block">Legal search</span>
                  <p className="text-[10px] text-gray-300">Verification of registry AGIS file files.</p>
                </div>
                <div className="space-y-2">
                  <div className="bg-white/10 h-10 w-10 rounded-full flex items-center justify-center mx-auto text-[#C8A44D] font-bold text-sm">4</div>
                  <span className="font-bold text-white block">Escrow Close</span>
                  <p className="text-[10px] text-gray-300">Payment is released only after deed allocation letters.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 9. BLOG PAGE */}
        {activePage === 'blog' && (
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
            {!selectedBlogId ? (
              <>
                <div className="text-center space-y-2">
                  <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block">District Intel</span>
                  <h1 className="text-3xl font-black text-[#0A2342] tracking-tight">Abuja Real Estate Blog</h1>
                  <p className="text-sm text-gray-500 max-w-lg mx-auto">
                    Objective advice, comparisons, and safe purchase checklists from our compliant compliance desk.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {blogPosts.map((post) => (
                    <div 
                      key={post.id} 
                      onClick={() => setSelectedBlogId(post.id)}
                      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-44 bg-gray-200 overflow-hidden relative">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          <span className="absolute top-3 left-3 bg-[#0A2342] text-[#C8A44D] text-[9px] font-bold uppercase px-2 py-0.5 rounded shadow">
                            {post.category}
                          </span>
                        </div>
                        <div className="p-5 space-y-2">
                          <span className="text-[10px] text-gray-400 font-bold block">{post.date} &bull; {post.readTime}</span>
                          <h3 className="font-black text-[#0A2342] text-base group-hover:text-[#C8A44D] transition-colors leading-tight">
                            {post.title}
                          </h3>
                          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                        </div>
                      </div>
                      <span className="p-5 pt-0 text-xs font-bold text-[#C8A44D] block group-hover:translate-x-1 transition-transform">
                        Read Article &rarr;
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              // Individual Blog Article view
              <div className="space-y-6">
                <button
                  onClick={() => setSelectedBlogId(null)}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-[#0A2342] hover:text-[#C8A44D] transition-colors cursor-pointer group"
                >
                  <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Blog Articles</span>
                </button>

                {(() => {
                  const post = blogPosts.find(b => b.id === selectedBlogId)!;
                  return (
                    <article className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-6 sm:p-8 space-y-6 animate-fadeIn">
                      <div className="space-y-2 border-b border-gray-100 pb-5">
                        <span className="px-2.5 py-1 bg-[#0A2342]/10 text-[#0A2342] text-[10px] font-bold uppercase rounded-md">
                          {post.category}
                        </span>
                        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight pt-2">{post.title}</h1>
                        <span className="text-xs text-gray-400 block font-medium">{post.date} &bull; {post.readTime} &bull; Written by Compliance Board</span>
                      </div>

                      <div className="h-64 sm:h-80 bg-gray-150 rounded-xl overflow-hidden">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                      </div>

                      <div className="text-xs text-gray-700 leading-relaxed space-y-4 whitespace-pre-line text-justify font-normal prose max-w-none">
                        {post.content}
                      </div>
                    </article>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {/* 10. CONTACT US VIEW */}
        {activePage === 'contact' && (
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-10">
            <div className="text-center space-y-2">
              <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block">Reach our Desk</span>
              <h1 className="text-3xl font-black text-[#0A2342] tracking-tight">Contact Abuja Property Hub</h1>
              <p className="text-sm text-gray-500 max-w-lg mx-auto">
                Got compliance questions, AGIS deed checking needs, or looking to schedule physical consultations? Send us an inquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Form */}
              <div className="bg-white border border-gray-100 rounded-2xl shadow p-6 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Direct Inquiry Form</h3>
                
                {contactSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center animate-fadeIn space-y-2">
                    <CheckCircle className="h-6 w-6 text-emerald-600 mx-auto" />
                    <span className="text-emerald-700 font-bold text-xs block">Thank You! Message Lodged.</span>
                    <p className="text-[10px] text-gray-500">A representative has been assigned to coordinate response protocols.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Inquiry details</label>
                      <textarea
                        rows={4}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none leading-relaxed"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#0A2342] hover:bg-[#133c69] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow cursor-pointer"
                    >
                      Submit Message
                    </button>
                  </form>
                )}
              </div>

              {/* Info & Map */}
              <div className="space-y-6">
                <div className="bg-[#0A2342] text-white rounded-2xl p-6 border-l-4 border-[#C8A44D] shadow space-y-4">
                  <h4 className="text-xs font-bold text-gray-300 uppercase tracking-widest font-mono">Central Office Registry</h4>
                  
                  <div className="space-y-3 text-xs">
                    <div className="flex items-start space-x-2.5">
                      <MapPin className="h-5 w-5 text-[#C8A44D] flex-shrink-0" />
                      <div>
                        <span className="font-bold block">Abuja Headquarters</span>
                        <span className="text-gray-300">Plot 12A, Gana Street, Maitama, Abuja, FCT, Nigeria</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2.5 border-t border-white/10 pt-3">
                      <Phone className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                      <div>
                        <span className="font-bold block">Hotline support</span>
                        <span className="text-gray-300">+234 (0) 800-ABUJA-PROP</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2.5 border-t border-white/10 pt-3">
                      <Mail className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                      <div>
                        <span className="font-bold block">Corporate Registry Email</span>
                        <span className="text-gray-300">desk@abujapropertyhub.com</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated Map */}
                <div className="relative h-44 bg-slate-100 rounded-2xl border border-gray-200 overflow-hidden flex items-center justify-center text-center">
                  <div className="absolute inset-0 bg-grid opacity-10" />
                  <div className="absolute border-4 border-[#C8A44D]/20 rounded-full h-24 w-24" />
                  <div className="absolute p-2 bg-[#0A2342] text-white rounded-full shadow border-2 border-white animate-bounce">
                    <MapPin className="h-5 w-5 text-[#C8A44D]" />
                  </div>
                  <span className="absolute bottom-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-white/80 px-2 py-0.5 rounded border">
                    Maitama Gana Street Office Block
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 11. BOOK INSPECTION VIEW */}
        {activePage === 'book-inspection' && (
          <div className="max-w-xl mx-auto px-4 py-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs text-[#C8A44D] font-bold uppercase tracking-widest block">Inspection Desk</span>
              <h1 className="text-3xl font-black text-[#0A2342] tracking-tight">Book Property Inspection</h1>
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                Schedule a secure physical walkthrough or immersive WhatsApp Live Zoom virtual tour with certified compliance officers.
              </p>
            </div>

            {inspectionSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center animate-fadeIn space-y-4">
                <div className="bg-emerald-100 text-emerald-600 h-14 w-14 rounded-full flex items-center justify-center mx-auto">
                  <Calendar className="h-8 w-8" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Inspection Slot Booked Successfully!</h2>
                <p className="text-sm text-gray-600">
                  Your booking details are logged. A licensed coordinator has been assigned. You will receive SMS & email confirmation in under 15 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInspectionSubmit} className="bg-white border border-gray-100 shadow-xl rounded-2xl p-6 sm:p-8 space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={inspectionForm.name}
                    onChange={(e) => setInspectionForm({ ...inspectionForm, name: e.target.value })}
                    placeholder="e.g. Kolawole Adeleke"
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={inspectionForm.email}
                      onChange={(e) => setInspectionForm({ ...inspectionForm, email: e.target.value })}
                      placeholder="e.g. adeleke@gmail.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={inspectionForm.phone}
                      onChange={(e) => setInspectionForm({ ...inspectionForm, phone: e.target.value })}
                      placeholder="e.g. +44 7911 123456"
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Select Target Property</label>
                  <select
                    value={inspectionForm.propertyTitle || inspectionPrefillProperty}
                    onChange={(e) => setInspectionForm({ ...inspectionForm, propertyTitle: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                  >
                    <option value="">-- Choose from Vetted Portfolio --</option>
                    {properties.map(p => <option key={p.id} value={p.title}>{p.title} ({p.location})</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Pick Date</label>
                    <input
                      type="date"
                      required
                      value={inspectionForm.date}
                      onChange={(e) => setInspectionForm({ ...inspectionForm, date: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Preferred Time Slot</label>
                    <select
                      value={inspectionForm.timeSlot}
                      onChange={(e) => setInspectionForm({ ...inspectionForm, timeSlot: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded p-2.5 text-xs focus:ring-2 focus:ring-[#0A2342] outline-none cursor-pointer"
                    >
                      <option value="Morning (9AM - 12PM)">Morning (9AM - 12PM)</option>
                      <option value="Afternoon (1PM - 4PM)">Afternoon (1PM - 4PM)</option>
                      <option value="Evening (4PM - 7PM)">Evening (4PM - 7PM)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5">Walkthrough Class Preference</label>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <label className={`p-3 rounded-lg border text-center font-semibold cursor-pointer transition-colors block ${
                      inspectionForm.inspectionType === 'virtual_live'
                        ? 'border-[#0A2342] bg-[#0A2342]/5 text-[#0A2342]'
                        : 'border-gray-200 text-gray-600'
                    }`}>
                      <input
                        type="radio"
                        name="inspectionType"
                        value="virtual_live"
                        checked={inspectionForm.inspectionType === 'virtual_live'}
                        onChange={() => setInspectionForm({ ...inspectionForm, inspectionType: 'virtual_live' })}
                        className="sr-only"
                      />
                      <span>Virtual Live (WhatsApp/Zoom)</span>
                    </label>

                    <label className={`p-3 rounded-lg border text-center font-semibold cursor-pointer transition-colors block ${
                      inspectionForm.inspectionType === 'physical'
                        ? 'border-[#0A2342] bg-[#0A2342]/5 text-[#0A2342]'
                        : 'border-gray-200 text-gray-600'
                    }`}>
                      <input
                        type="radio"
                        name="inspectionType"
                        value="physical"
                        checked={inspectionForm.inspectionType === 'physical'}
                        onChange={() => setInspectionForm({ ...inspectionForm, inspectionType: 'physical' })}
                        className="sr-only"
                      />
                      <span>Physical Ground Inspection</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0A2342] hover:bg-[#153e6b] text-white font-extrabold uppercase tracking-wider text-xs rounded-lg shadow cursor-pointer mt-4"
                >
                  Confirm Slot Booking
                </button>
              </form>
            )}
          </div>
        )}
      </main>

      {/* Global exit intent, promotional popup, sticky WhatsApp */}
      <PopUpOffers onAddLead={handleAddLead} />

      {/* Footer view */}
      <footer className="bg-[#0A2342] text-white border-t border-[#C8A44D]/20 pt-16 pb-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/5 pb-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-[#C8A44D] p-2 rounded text-[#0A2342]">
                <Landmark className="h-5 w-5" />
              </div>
              <span className="text-lg font-black tracking-wider text-white">
                ABUJA <span className="text-[#C8A44D]">PROPERTY</span>
              </span>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed text-justify">
              Abuja Property Hub RC 1928374 is Nigeria’s premiere AGIS title audited real estate portal. Dedicated to providing fully certified, secure transactional services for local and diaspora investors.
            </p>
          </div>

          {/* Links Col 1 */}
          <div className="space-y-4 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-gray-300">Browse Portfolios</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-[#C8A44D] cursor-pointer" onClick={() => { setActivePage('buy'); setSelectedPropertyId(null); }}>Luxury Mansions</li>
              <li className="hover:text-[#C8A44D] cursor-pointer" onClick={() => { setActivePage('buy'); setSelectedPropertyId(null); }}>Contemporary Duplexes</li>
              <li className="hover:text-[#C8A44D] cursor-pointer" onClick={() => { setActivePage('rent'); setSelectedPropertyId(null); }}>Serviced Apartments</li>
              <li className="hover:text-[#C8A44D] cursor-pointer" onClick={() => { setActivePage('buy'); setSelectedPropertyId(null); }}>Land Banking Lugbe</li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div className="space-y-4 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-gray-300">Agency Desks</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-[#C8A44D] cursor-pointer" onClick={() => { setActivePage('locations'); setSelectedPropertyId(null); }}>Neighborhood Intel</li>
              <li className="hover:text-[#C8A44D] cursor-pointer" onClick={() => { setActivePage('investment'); setSelectedPropertyId(null); }}>ROI Projection Tool</li>
              <li className="hover:text-[#C8A44D] cursor-pointer" onClick={() => { setActivePage('sell'); setSelectedPropertyId(null); }}>Landlord Lister</li>
              <li className="hover:text-[#C8A44D] cursor-pointer" onClick={() => { setActivePage('blog'); setSelectedPropertyId(null); selectedBlogId && setSelectedBlogId(null); }}>Market Reports</li>
            </ul>
          </div>

          {/* Contact col */}
          <div className="space-y-4 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-gray-300">Regulatory Compliance</h4>
            <p className="text-[11px] text-gray-400 leading-normal">
              Plot 12A, Gana Street, Maitama, Abuja. Licensed by Federal Capital Development Authority (FCDA).
            </p>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[10px] text-emerald-400 font-bold uppercase">
                &bull; AGIS verified
              </span>
              <span className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[10px] text-emerald-400 font-bold uppercase">
                &bull; FCDA compliant
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-400 gap-4">
          <span>&copy; 2026 Abuja Property Hub (RC 1928374). All Rights Reserved.</span>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">Security Policy</span>
            <span>&bull;</span>
            <span className="hover:text-white cursor-pointer">Deed Protection Guarantee</span>
            <span>&bull;</span>
            <span className="hover:text-white cursor-pointer" onClick={() => setOpenAdmin(!openAdmin)}>CRM Portal login</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
