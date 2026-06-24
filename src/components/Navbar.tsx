import React, { useState } from 'react';
import { Menu, X, Landmark, PhoneCall, LayoutDashboard, KeyRound } from 'lucide-react';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  openAdmin: boolean;
  setOpenAdmin: (val: boolean) => void;
  leadCount: number;
}

export default function Navbar({
  activePage,
  setActivePage,
  openAdmin,
  setOpenAdmin,
  leadCount
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'buy', label: 'Buy Property' },
    { id: 'rent', label: 'Rent/Short-let' },
    { id: 'sell', label: 'Sell Property' },
    { id: 'locations', label: 'Abuja Locations' },
    { id: 'investment', label: 'Property Investment' },
    { id: 'about', label: 'About Us' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (pageId: string) => {
    setActivePage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0A2342] text-white shadow-md border-b border-[#C8A44D]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="bg-[#C8A44D] p-2.5 rounded-lg text-[#0A2342] shadow-md group-hover:scale-105 transition-transform">
              <Landmark className="h-6 w-6 stroke-[2]" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white block">
                ABUJA <span className="text-[#C8A44D]">PROPERTY</span>
              </span>
              <span className="text-[10px] font-mono tracking-[0.25em] text-gray-300 block -mt-1 uppercase">
                Elite Hub &bull; CAC Registered
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-xs font-medium uppercase tracking-wider transition-colors duration-150 rounded-md ${
                  activePage === item.id
                    ? 'text-[#C8A44D] bg-[#0d2e57]'
                    : 'text-gray-300 hover:text-[#C8A44D] hover:bg-[#0a274a]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Lead Dashboard Trigger */}
            <button
              onClick={() => setOpenAdmin(!openAdmin)}
              className={`flex items-center space-x-2 px-3 py-2 text-xs rounded-md font-medium tracking-wide transition-all border ${
                openAdmin 
                  ? 'bg-emerald-600 border-emerald-500 text-white' 
                  : 'bg-transparent border-[#C8A44D]/40 text-[#C8A44D] hover:bg-[#C8A44D]/10'
              }`}
              title="Show Lead Generation CRM Dashboard"
            >
              <KeyRound className="h-4 w-4" />
              <span>CRM Portal</span>
              {leadCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-red-500 text-white rounded-full font-bold animate-pulse">
                  {leadCount}
                </span>
              )}
            </button>

            <button
              onClick={() => handleNavClick('book-inspection')}
              className={`flex items-center space-x-1 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#0A2342] bg-[#C8A44D] hover:bg-[#b08d3a] rounded-full shadow-md transition-all duration-200 active:scale-95 ${
                activePage === 'book-inspection' ? 'ring-2 ring-[#C8A44D] ring-offset-2 ring-offset-[#0A2342]' : ''
              }`}
            >
              <PhoneCall className="h-3.5 w-3.5 mr-1" />
              <span>Book Inspection</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setOpenAdmin(!openAdmin)}
              className={`p-2 rounded-md ${
                openAdmin ? 'text-emerald-400 bg-slate-800' : 'text-[#C8A44D]'
              }`}
            >
              <KeyRound className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-[#0a274a] focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#0A2342] border-t border-[#C8A44D]/20 animate-fadeIn">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 text-sm font-medium uppercase tracking-wider rounded-md ${
                  activePage === item.id
                    ? 'text-[#C8A44D] bg-[#0d2e57]'
                    : 'text-gray-300 hover:text-white hover:bg-[#0a274a]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 pb-2 border-t border-gray-700 px-4 space-y-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleNavClick('book-inspection');
                }}
                className="flex items-center justify-center space-x-2 w-full py-3 text-sm font-bold uppercase tracking-wider text-[#0A2342] bg-[#C8A44D] hover:bg-[#e0b958] rounded-md shadow"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Book Inspection</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
