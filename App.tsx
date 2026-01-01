
import React, { useState, useEffect, useRef } from 'react';
import { ProposalData, Office } from './types';
import { INITIAL_PROPOSAL, COLOR_PRESETS } from './constants';
import { SectionEditor } from './components/SectionEditor';
import { PricingEditor } from './components/PricingEditor';
import { ProposalPreview } from './components/ProposalPreview';
import { BankDetailsEditor } from './components/BankDetailsEditor';
import { 
  FileText, 
  User, 
  Layers, 
  DollarSign, 
  Settings, 
  Download, 
  Menu,
  X,
  CreditCard,
  Palette,
  Eye,
  Edit3,
  Globe,
  Trash2,
  Plus
} from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<ProposalData>(INITIAL_PROPOSAL);
  const [activeSection, setActiveSection] = useState('general');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Default closed on mobile
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);

  // Sync title with document
  useEffect(() => {
    document.title = `${data.title} | Proposely Builder`;
    
    // Auto-open sidebar on larger screens
    if (window.innerWidth >= 1024) {
      setIsSidebarOpen(true);
    }
  }, [data.title]);

  // Handle scroll detection to update active sidebar item
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const observerOptions = {
      root: container,
      rootMargin: '-20% 0px -70% 0px', // Trigger when section is near the top
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      // Prevent observer updates if we are currently performing a smooth scroll triggered by click
      if (isScrollingRef.current) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = container.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [mobileView]); // Re-run when view changes as container visibility changes

  const handleExport = () => {
    window.print();
  };

  const updateField = (category: keyof ProposalData, field: string, value: any) => {
    if (category === 'sender' || category === 'client') {
      setData(prev => ({
        ...prev,
        [category]: { ...prev[category], [field]: value }
      }));
    } else {
      setData(prev => ({ ...prev, [category]: value }));
    }
  };

  const addOffice = () => {
    const newOffice: Office = {
      id: Math.random().toString(36).substr(2, 9),
      countryCode: 'USA',
      countryName: 'New Country',
      address: ''
    };
    setData(prev => ({ ...prev, offices: [...(prev.offices || []), newOffice] }));
  };

  const updateOffice = (id: string, field: keyof Office, value: string) => {
    setData(prev => ({
      ...prev,
      offices: (prev.offices || []).map(o => o.id === id ? { ...o, [field]: value } : o)
    }));
  };

  const removeOffice = (id: string) => {
    setData(prev => ({
      ...prev,
      offices: (prev.offices || []).filter(o => o.id !== id)
    }));
  };

  const navItems = [
    { id: 'general', label: 'Basic Info', icon: FileText },
    { id: 'parties', label: 'Sender & Client', icon: User },
    { id: 'content', label: 'Proposal Content', icon: Layers },
    { id: 'pricing', label: 'Pricing & Terms', icon: DollarSign },
    { id: 'payment', label: 'Payment Details', icon: CreditCard },
    { id: 'closing', label: 'Closing & Presence', icon: Globe },
    { id: 'appearance', label: 'Appearance', icon: Settings },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      isScrollingRef.current = true;
      setActiveSection(id);
      element.scrollIntoView({ behavior: 'smooth' });
      
      // Reset scrolling flag after animation finishes
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 800);

      if (window.innerWidth < 1024) setIsSidebarOpen(false);
      setMobileView('edit');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans relative">
      {/* Sidebar - Quick Navigation */}
      <aside 
        className={`no-print fixed inset-y-0 left-0 z-[100] transition-all duration-300 bg-white border-r border-gray-200 flex flex-col 
          ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-20 -translate-x-full lg:translate-x-0 lg:w-20'} 
          lg:static`}
      >
        <div className={`p-4 lg:p-6 flex items-center border-b border-gray-100 h-[70px] lg:h-[88px] ${isSidebarOpen ? 'justify-between' : 'justify-center'}`}>
          {isSidebarOpen && (
            <div className="flex items-center gap-3 animate-in fade-in duration-300">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg">P</div>
              <span className="font-bold text-gray-900 tracking-tight text-lg">Proposely</span>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
            className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 transition-colors"
            aria-label="Toggle menu"
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <nav className="flex-1 py-8 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeSection === item.id 
                  ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50'
              } ${!isSidebarOpen ? 'justify-center' : ''}`}
            >
              <item.icon size={20} className={`${activeSection === item.id ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
              {isSidebarOpen && <span className="text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-[90] lg:hidden no-print" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Container Divided into Two Panels */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Mobile Sidebar Toggle */}
        {!isSidebarOpen && (
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden fixed bottom-24 left-6 z-[80] p-4 bg-gray-900 text-white rounded-full shadow-2xl active:scale-90 no-print"
          >
            <Menu size={24} />
          </button>
        )}

        {/* Left Panel: Scrollable Form Details */}
        <div 
          className={`no-print w-full lg:w-[450px] xl:w-[500px] bg-white border-r border-gray-200 overflow-y-auto flex flex-col shadow-inner custom-scrollbar transition-all duration-300
            ${mobileView === 'edit' ? 'flex' : 'hidden lg:flex'}`} 
          ref={scrollContainerRef}
        >
          <div className="p-6 md:p-10 space-y-12 lg:space-y-20 pb-40">
            
            {/* Basic Info Section */}
            <section id="general" className="space-y-6 lg:space-y-8 scroll-mt-20 animate-in slide-in-from-bottom-4 duration-500">
              <header>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">Basic Info</h2>
                <p className="text-gray-500 mt-2 text-sm lg:text-base leading-relaxed">Adjust the core details of your proposal.</p>
              </header>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Proposal Title</label>
                  <input 
                    type="text" 
                    value={data.title}
                    onChange={(e) => updateField('title', '', e.target.value)}
                    className="w-full px-4 py-3 lg:px-5 lg:py-4 bg-gray-50/50 border border-gray-100 rounded-xl lg:rounded-2xl focus:ring-2 focus:ring-indigo-500 bg-white outline-none transition-all shadow-sm focus:shadow-md"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Proposal #</label>
                    <input 
                      type="text" 
                      value={data.proposalNumber}
                      onChange={(e) => updateField('proposalNumber', '', e.target.value)}
                      className="w-full px-4 py-3 lg:px-5 lg:py-4 bg-gray-50/50 border border-gray-100 rounded-xl lg:rounded-2xl outline-none shadow-sm focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Currency Code</label>
                    <input 
                      type="text" 
                      value={data.currency}
                      onChange={(e) => updateField('currency', '', e.target.value)}
                      className="w-full px-4 py-3 lg:px-5 lg:py-4 bg-gray-50/50 border border-gray-100 rounded-xl lg:rounded-2xl outline-none shadow-sm focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Issue Date</label>
                    <input 
                      type="date" 
                      value={data.date}
                      onChange={(e) => updateField('date', '', e.target.value)}
                      className="w-full px-4 py-3 lg:px-5 lg:py-4 bg-gray-50/50 border border-gray-100 rounded-xl lg:rounded-2xl outline-none shadow-sm focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Valid Until</label>
                    <input 
                      type="date" 
                      value={data.validUntil}
                      onChange={(e) => updateField('validUntil', '', e.target.value)}
                      className="w-full px-4 py-3 lg:px-5 lg:py-4 bg-gray-50/50 border border-gray-100 rounded-xl lg:rounded-2xl outline-none shadow-sm focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Sender & Client Section */}
            <section id="parties" className="space-y-10 lg:space-y-12 scroll-mt-20">
              <div className="space-y-6">
                <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                  <div className="w-1 h-6 bg-indigo-500 rounded-full"></div>
                  Your Company Details
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <input placeholder="Company Name" type="text" value={data.sender.company} onChange={(e) => updateField('sender', 'company', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                  <input placeholder="Contact Name" type="text" value={data.sender.name} onChange={(e) => updateField('sender', 'name', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                  <input placeholder="Email" type="text" value={data.sender.email} onChange={(e) => updateField('sender', 'email', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                  <input placeholder="Phone" type="text" value={data.sender.phone} onChange={(e) => updateField('sender', 'phone', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                  <textarea placeholder="Address" value={data.sender.address} onChange={(e) => updateField('sender', 'address', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" rows={2} />
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                  <div className="w-1 h-6 bg-rose-500 rounded-full"></div>
                  Client Details
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <input placeholder="Client Company" type="text" value={data.client.company} onChange={(e) => updateField('client', 'company', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
                  <input placeholder="Client Name" type="text" value={data.client.name} onChange={(e) => updateField('client', 'name', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
                  <input placeholder="Client Email" type="text" value={data.client.email} onChange={(e) => updateField('client', 'email', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
                  <textarea placeholder="Client Address" value={data.client.address} onChange={(e) => updateField('client', 'address', e.target.value)} className="w-full px-5 py-3 border border-gray-100 bg-gray-50/30 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" rows={2} />
                </div>
              </div>
            </section>

            {/* Content Section */}
            <section id="content" className="space-y-6 lg:space-y-8 scroll-mt-20">
              <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                <div className="w-1 h-6 bg-amber-500 rounded-full"></div>
                Proposal Content
              </h4>
              <SectionEditor sections={data.sections} onChange={(sections) => updateField('sections', '', sections)} />
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="space-y-6 lg:space-y-8 scroll-mt-20">
              <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                <div className="w-1 h-6 bg-emerald-500 rounded-full"></div>
                Pricing & Terms
              </h4>
              <PricingEditor items={data.lineItems} onChange={(items) => updateField('lineItems', '', items)} currency={data.currency} />
              <div className="pt-4 lg:pt-6">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Terms & Notes</label>
                <textarea 
                  value={data.notes}
                  onChange={(e) => updateField('notes', '', e.target.value)}
                  className="w-full px-4 py-3 lg:px-5 lg:py-4 border border-gray-100 bg-gray-50/30 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  rows={4}
                  placeholder="Payment terms, project dependencies..."
                />
              </div>
            </section>

            {/* Payment Details Section */}
            <section id="payment" className="space-y-6 lg:space-y-8 scroll-mt-20">
              <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
                Payment Details
              </h4>
              <BankDetailsEditor accounts={data.bankAccounts} onChange={(a) => updateField('bankAccounts', '', a)} />
            </section>

            {/* Closing & Presence Section (NEW EDITOR) */}
            <section id="closing" className="space-y-12 scroll-mt-20">
              <div className="space-y-6">
                <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                  <div className="w-1 h-6 bg-cyan-500 rounded-full"></div>
                  Closing Elements
                </h4>
                
                <div className="space-y-4">
                   <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Closing Quote</label>
                    <textarea
                      value={data.closingQuote}
                      onChange={(e) => updateField('closingQuote', '', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-100 bg-gray-50/30 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500 font-serif italic text-sm"
                      rows={2}
                      placeholder="Enter a motivational quote..."
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Certification Label</label>
                      <input
                        type="text"
                        value={data.certification}
                        onChange={(e) => updateField('certification', '', e.target.value)}
                        className="w-full px-4 py-2 text-xs border border-gray-100 bg-gray-50/30 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="ISO 9001..."
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">GST / Tax ID</label>
                      <input
                        type="text"
                        value={data.gstNumber}
                        onChange={(e) => updateField('gstNumber', '', e.target.value)}
                        className="w-full px-4 py-2 text-xs border border-gray-100 bg-gray-50/30 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="GST Number"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                  <div className="w-1 h-6 bg-sky-500 rounded-full"></div>
                  Global Presence (Offices)
                </h4>
                
                <div className="space-y-4">
                  {(data.offices || []).map((office) => (
                    <div key={office.id} className="p-4 border border-gray-100 bg-white rounded-xl relative shadow-sm animate-in fade-in slide-in-from-top-2">
                       <button 
                        onClick={() => removeOffice(office.id)}
                        className="absolute top-2 right-2 text-gray-300 hover:text-red-500 p-1 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                      <div className="grid grid-cols-2 gap-3 mb-3">
                         <div className="space-y-1">
                          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Country Code</label>
                          <input
                            type="text"
                            value={office.countryCode}
                            onChange={(e) => updateOffice(office.id, 'countryCode', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs font-black border border-gray-50 bg-gray-50/50 rounded-lg outline-none"
                            placeholder="e.g. USA"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Country Name</label>
                          <input
                            type="text"
                            value={office.countryName}
                            onChange={(e) => updateOffice(office.id, 'countryName', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs font-bold border border-gray-50 bg-gray-50/50 rounded-lg outline-none"
                            placeholder="United States"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Address</label>
                        <textarea
                          value={office.address}
                          onChange={(e) => updateOffice(office.id, 'address', e.target.value)}
                          className="w-full px-3 py-1.5 text-[10px] border border-gray-50 bg-gray-50/50 rounded-lg outline-none"
                          rows={2}
                          placeholder="Full address details"
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={addOffice}
                    className="w-full py-4 border-2 border-dashed border-gray-100 rounded-xl text-gray-400 hover:text-sky-500 hover:border-sky-300 transition-all flex items-center justify-center gap-2 text-xs font-bold"
                  >
                    <Plus size={16} /> Add Global Location
                  </button>
                </div>
              </div>
            </section>

            {/* Appearance Section */}
            <section id="appearance" className="space-y-6 lg:space-y-8 scroll-mt-20">
              <h4 className="font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-3">
                <div className="w-1 h-6 bg-purple-500 rounded-full"></div>
                Appearance
              </h4>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Color Presets</label>
                  <div className="flex gap-3 lg:gap-4 flex-wrap">
                    {COLOR_PRESETS.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => updateField('accentColor', '', color.value)}
                        className={`w-10 h-10 lg:w-12 lg:h-12 rounded-full transition-all flex items-center justify-center hover:scale-110 active:scale-95 shadow-sm ${data.accentColor === color.value ? 'ring-4 ring-offset-2' : ''}`}
                        style={{ backgroundColor: color.value, borderColor: 'white' }}
                      >
                        {data.accentColor === color.value && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </button>
                    ))}
                    
                    {!COLOR_PRESETS.some(c => c.value.toLowerCase() === data.accentColor.toLowerCase()) && (
                      <div 
                        className="w-10 h-10 lg:w-12 lg:h-12 rounded-full ring-4 ring-offset-2 flex items-center justify-center animate-in zoom-in duration-300 shadow-lg"
                        style={{ backgroundColor: data.accentColor }}
                      >
                         <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-4">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Palette size={14} className="text-gray-400" />
                    Custom Appearance
                  </label>
                  <div className="flex gap-4 items-center">
                    <input 
                      type="color" 
                      value={data.accentColor} 
                      onChange={(e) => updateField('accentColor', '', e.target.value)}
                      className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl border-none p-0 bg-transparent cursor-pointer shadow-sm hover:shadow-md transition-all"
                    />
                    <div className="flex-1 relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-sm">#</span>
                      <input 
                        type="text" 
                        placeholder="HEX CODE"
                        value={data.accentColor.replace('#', '')}
                        onChange={(e) => {
                          const val = e.target.value.trim();
                          if (val.length <= 6) {
                             updateField('accentColor', '', `#${val}`);
                          }
                        }}
                        className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-mono text-sm focus:ring-2 focus:ring-purple-500 outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>

        {/* Right Panel: Template Preview */}
        <div 
          className={`flex-1 bg-gray-100 overflow-y-auto p-4 md:p-8 lg:p-12 print:bg-white print:p-0 custom-scrollbar transition-all duration-300
            ${mobileView === 'preview' ? 'flex flex-col' : 'hidden lg:flex lg:flex-col'}`}
        >
          <div className="no-print mb-6 lg:mb-8 flex justify-between items-center max-w-[800px] mx-auto w-full">
            <div className="flex items-center gap-2 lg:gap-3 bg-white px-3 py-1.5 lg:px-4 lg:py-2 rounded-full shadow-sm border border-gray-100">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] lg:text-xs font-bold text-gray-500 uppercase tracking-widest">Live Preview</span>
            </div>
            <div className="flex gap-2">
               <button 
                onClick={handleExport}
                className="px-4 py-2 lg:px-8 lg:py-3 bg-indigo-600 text-white font-bold text-xs lg:text-sm rounded-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2 active:scale-95"
              >
                <Download size={16} className="lg:w-[18px] lg:h-[18px]" /> 
                <span className="hidden sm:inline">Print</span>
              </button>
            </div>
          </div>
          
          <div className="max-w-[800px] mx-auto w-full transition-all duration-500 mb-20 lg:mb-0">
            <ProposalPreview data={data} />
          </div>
        </div>

        {/* Mobile View Switcher - Fixed at bottom */}
        <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 flex bg-white rounded-full shadow-2xl p-1.5 border border-gray-200 z-[80] no-print">
          <button 
            onClick={() => setMobileView('edit')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all ${mobileView === 'edit' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <Edit3 size={18} />
            Edit
          </button>
          <button 
            onClick={() => setMobileView('preview')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all ${mobileView === 'preview' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <Eye size={18} />
            Preview
          </button>
        </div>

      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
        @media print {
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default App;
