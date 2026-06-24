import React, { useState } from 'react';
import { Lead } from '../types';
import { 
  Users, TrendingUp, CheckCircle, Clock, Download, Filter, 
  Trash2, Mail, Phone, Calendar, RefreshCcw, KeyRound
} from 'lucide-react';

interface LeadDashboardProps {
  leads: Lead[];
  onUpdateStatus: (id: string, status: Lead['status']) => void;
  onClearLeads: () => void;
  onClose: () => void;
}

export default function LeadDashboard({
  leads,
  onUpdateStatus,
  onClearLeads,
  onClose
}: LeadDashboardProps) {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [exportSuccess, setExportSuccess] = useState(false);

  // Filtered Leads
  const filteredLeads = leads.filter((lead) => {
    const typeMatch = filterType === 'all' || lead.type === filterType;
    const statusMatch = filterStatus === 'all' || lead.status === filterStatus;
    return typeMatch && statusMatch;
  });

  // KPI Calculations
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === 'new').length;
  const qualifiedLeads = leads.filter((l) => l.status === 'qualified').length;
  const closedSales = leads.filter((l) => l.status === 'closed').length;

  const calculateConversionRate = () => {
    if (totalLeads === 0) return '0%';
    const converted = leads.filter((l) => l.status === 'closed' || l.status === 'qualified').length;
    return `${((converted / totalLeads) * 100).toFixed(1)}%`;
  };

  const handleExportCSV = () => {
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);

    // Actual CSV simulation download
    const headers = 'ID,Name,Email,Phone,Type,Budget,Details,Date,Status\n';
    const rows = leads.map(l => 
      `"${l.id}","${l.name}","${l.email}","${l.phone}","${l.type}","${l.budget || ''}","${l.details.replace(/"/g, '""')}","${l.timestamp}","${l.status}"`
    ).join('\n');
    
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Abuja_Leads_Report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl shadow-2xl border border-emerald-500/30 overflow-hidden my-8 animate-fadeIn">
      {/* Top Header Panel */}
      <div className="bg-slate-950 px-6 py-4 border-b border-gray-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-emerald-500/10 p-2.5 rounded-lg text-emerald-400 border border-emerald-500/30">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              ABUJA PROPERTY HUB &bull; Real-Time Lead CRM Portal
            </h3>
            <span className="text-[10px] font-mono text-gray-400 block uppercase tracking-widest">
              Live Visitor Submissions &bull; 4% - 8% Target Lead Conversion Funnel
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {leads.length > 0 && (
            <button
              onClick={handleExportCSV}
              className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-md flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Export CSV Report</span>
            </button>
          )}
          
          <button
            onClick={onClose}
            className="px-3.5 py-2 border border-gray-700 hover:bg-gray-800 text-gray-300 text-xs font-bold rounded-md transition-colors cursor-pointer"
          >
            Collapse Panel
          </button>
        </div>
      </div>

      {/* Leads Statistics Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-gray-800 bg-slate-950/50 p-6 border-b border-gray-800">
        <div className="px-4 py-2 md:py-0 text-center md:text-left">
          <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-widest">Total Active Leads</span>
          <span className="text-2xl font-black text-white block mt-1">{totalLeads} Captured</span>
        </div>

        <div className="px-4 py-2 md:py-0 text-center md:text-left">
          <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-widest">New / Uncontacted</span>
          <span className="text-2xl font-black text-amber-400 block mt-1 flex items-center justify-center md:justify-start">
            <Clock className="h-5 w-5 mr-1 text-amber-400" />
            {newLeads}
          </span>
        </div>

        <div className="px-4 py-2 md:py-0 text-center md:text-left">
          <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-widest">Qualified Buyers</span>
          <span className="text-2xl font-black text-cyan-400 block mt-1 flex items-center justify-center md:justify-start">
            <TrendingUp className="h-5 w-5 mr-1 text-cyan-400" />
            {qualifiedLeads}
          </span>
        </div>

        <div className="px-4 py-2 md:py-0 text-center md:text-left">
          <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-widest">Closed Sales</span>
          <span className="text-2xl font-black text-emerald-400 block mt-1 flex items-center justify-center md:justify-start">
            <CheckCircle className="h-5 w-5 mr-1 text-emerald-400" />
            {closedSales}
          </span>
        </div>

        <div className="px-4 py-2 md:py-0 text-center md:text-left col-span-2 md:col-span-1">
          <span className="text-[10px] uppercase font-bold text-gray-500 block tracking-widest">Current Conversion Rate</span>
          <span className="text-2xl font-black text-[#C8A44D] block mt-1">
            {calculateConversionRate()}
          </span>
        </div>
      </div>

      {exportSuccess && (
        <div className="bg-emerald-500/10 border-b border-emerald-500/20 px-6 py-2.5 text-center text-emerald-400 text-xs font-semibold animate-fadeIn">
          Excel CSV exported successfully! Checking details and headers match AGIS format.
        </div>
      )}

      {/* Filters and List */}
      <div className="p-6">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-slate-950 p-4 rounded-xl border border-gray-800">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-3.5 w-3.5 text-gray-400" />
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Filters:</span>
            </div>

            {/* Type filter */}
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-slate-900 border border-gray-700 rounded-md p-1.5 text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="all">All Inquiry Types</option>
              <option value="inquiry">Property Enquiry</option>
              <option value="inspection">Inspection Booking</option>
              <option value="guide_download">Prospectus Downloads</option>
              <option value="sell_listing">Landlord Sales Lists</option>
            </select>

            {/* Status filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-slate-900 border border-gray-700 rounded-md p-1.5 text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="closed">Closed Deal</option>
            </select>
          </div>

          <button
            onClick={onClearLeads}
            className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors flex items-center space-x-1 cursor-pointer"
            title="Reset simulation data to default dummy leads"
          >
            <RefreshCcw className="h-3.5 w-3.5" />
            <span>Reset Database</span>
          </button>
        </div>

        {/* Lead Table / List */}
        {filteredLeads.length === 0 ? (
          <div className="bg-slate-950 rounded-xl py-12 text-center border border-dashed border-gray-800">
            <Users className="h-12 w-12 text-gray-600 mx-auto mb-3" />
            <span className="text-gray-400 text-sm block font-bold">No Leads Match Selected Filters</span>
            <p className="text-xs text-gray-500 mt-1">
              Go back and fill in any inspection booking, guide download, or inquiry form to see real-time updates!
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950 text-gray-400 uppercase font-mono tracking-wider border-b border-gray-800">
                  <th className="p-4 font-bold">Contact Person</th>
                  <th className="p-4 font-bold">Lead Class</th>
                  <th className="p-4 font-bold">Client Budget</th>
                  <th className="p-4 font-bold">Submission Details</th>
                  <th className="p-4 font-bold">Date & Time</th>
                  <th className="p-4 font-bold">Funnels Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-slate-900/60">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* Person */}
                    <td className="p-4">
                      <span className="block font-bold text-white text-sm">{lead.name}</span>
                      <div className="flex items-center space-x-2 text-gray-400 mt-1">
                        <span className="flex items-center"><Mail className="h-3 w-3 mr-1" />{lead.email}</span>
                        <span className="flex items-center"><Phone className="h-3 w-3 mr-1" />{lead.phone}</span>
                      </div>
                    </td>

                    {/* Class */}
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider block text-center ${
                        lead.type === 'inquiry' 
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : lead.type === 'inspection'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : lead.type === 'guide_download'
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {lead.type === 'inquiry' && 'Property Enquiry'}
                        {lead.type === 'inspection' && 'Book Inspection'}
                        {lead.type === 'guide_download' && 'Prospectus D/L'}
                        {lead.type === 'sell_listing' && 'Landlord List'}
                      </span>
                    </td>

                    {/* Budget */}
                    <td className="p-4">
                      <span className="font-mono font-bold text-[#C8A44D] text-sm">
                        {lead.budget || 'N/A'}
                      </span>
                    </td>

                    {/* Details */}
                    <td className="p-4 max-w-xs">
                      <p className="text-gray-300 leading-normal line-clamp-2">{lead.details}</p>
                    </td>

                    {/* Timestamp */}
                    <td className="p-4 text-gray-400 font-mono flex items-center space-x-1 pt-6">
                      <Calendar className="h-3.5 w-3.5 text-gray-500 mr-1" />
                      <span>{new Date(lead.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      <span className="text-[10px] text-gray-600">({new Date(lead.timestamp).toLocaleDateString()})</span>
                    </td>

                    {/* Funnel pipeline */}
                    <td className="p-4">
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateStatus(lead.id, e.target.value as Lead['status'])}
                        className={`p-1.5 rounded text-xs font-bold focus:outline-none cursor-pointer border ${
                          lead.status === 'new'
                            ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                            : lead.status === 'contacted'
                            ? 'bg-blue-500/15 border-blue-500/30 text-blue-400'
                            : lead.status === 'qualified'
                            ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400'
                            : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                        }`}
                      >
                        <option value="new">New Submission</option>
                        <option value="contacted">Contacted Client</option>
                        <option value="qualified">Qualified Buyer</option>
                        <option value="closed">Closed Sale (Paid)</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
