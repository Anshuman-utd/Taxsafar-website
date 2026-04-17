import React from 'react';
import { Mail, Phone, MapPin, Headset, FileText, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <div className="flex flex-col w-full bg-[#fcfcfd] min-h-screen pt-32 relative">
       {/* Aesthetic angled gradient background for top right */}
       <div className="absolute top-0 right-0 w-1/2 h-[600px] bg-gradient-to-bl from-slate-100 to-transparent -z-10 skew-x-12 translate-x-32 hidden md:block"></div>
       
       <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          {/* Header */}
          <div className="mb-16 max-w-2xl">
             <div className="text-[10px] font-bold text-brand-green uppercase tracking-[0.2em] mb-5">GET IN TOUCH</div>
             <h1 className="text-[3.5rem] md:text-[4rem] font-serif font-bold leading-[1.05] text-[#132442] mb-6 tracking-tight">
                Expert guidance for your <br />
                <span className="italic text-brand-green">financial journey.</span>
             </h1>
             <p className="text-[14px] text-slate-500 leading-relaxed max-w-md">
                Whether you're managing complex corporate tax or personal financial planning, our fiduciaries are here to provide clarity and precision.
             </p>
          </div>

          {/* Form and Office Details Grid */}
          <div className="grid md:grid-cols-[1fr_minmax(400px,1fr)] gap-8 mb-24 w-full">
             
             {/* Form Card */}
             <div className="bg-white p-12 w-full rounded-2xl shadow-[0_4px_40px_-5px_rgba(0,0,0,0.03)] border border-slate-100">
                <h3 className="text-xl font-bold font-sans text-[#132442] mb-8">Inquiry Form</h3>
                
                <form className="space-y-6">
                   <div className="grid grid-cols-2 gap-5">
                      <div>
                         <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">FULL NAME</label>
                         <input type="text" className="w-full bg-[#f8f9fc] text-[13px] text-slate-600 rounded px-5 py-4 border-none focus:ring-2 focus:ring-brand-green/50 outline-none transition-all duration-300" placeholder="John Doe" />
                      </div>
                      <div>
                         <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">EMAIL ADDRESS</label>
                         <input type="email" className="w-full bg-[#f8f9fc] text-[13px] text-slate-600 rounded px-5 py-4 border-none focus:ring-2 focus:ring-brand-green/50 outline-none transition-all duration-300" placeholder="john@example.com" />
                      </div>
                   </div>
                   
                   <div>
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">INTERESTED SERVICE</label>
                      <div className="relative">
                         <select className="w-full bg-[#f8f9fc] text-[13px] text-[#132442] rounded px-5 py-4 border-none focus:ring-2 focus:ring-brand-green/50 outline-none appearance-none cursor-pointer transition-all duration-300">
                            <option>Tax Compliance & Filing</option>
                            <option>Corporate Structuring</option>
                            <option>Auditing</option>
                            <option>Wealth Advisory</option>
                         </select>
                         <ChevronDownIcon className="w-4 h-4 text-slate-400 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                   </div>
                   
                   <div>
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">YOUR MESSAGE</label>
                      <textarea className="w-full bg-[#f8f9fc] text-[13px] text-slate-600 rounded px-5 py-4 border-none focus:ring-2 focus:ring-brand-green/50 outline-none min-h-[140px] resize-none transition-all duration-300" placeholder="How can we help you today?"></textarea>
                   </div>
                   
                   <div className="pt-2">
                      <button type="button" className="bg-[#132442] text-white text-[11px] font-bold px-8 py-3.5 rounded hover:bg-[#1A315C] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                         Send Message
                      </button>
                   </div>
                </form>
             </div>

             {/* Headquarters Card */}
             <div className="bg-[#0B152A] p-12 rounded-2xl shadow-xl flex flex-col items-start relative overflow-hidden text-white w-full h-full">
                {/* Decorative subtle lighting */}
                <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-green/20 blur-[80px] rounded-full pointer-events-none"></div>
                
                <div className="flex items-center gap-4 mb-10 relative z-10">
                   <div className="w-10 h-10 bg-[#162a35] rounded-full flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-[#3edfa5] fill-[#3edfa5]/20" />
                   </div>
                   <div>
                      <h4 className="text-lg font-bold">Headquarters</h4>
                      <p className="text-[11px] text-slate-400">Gurugram, India</p>
                   </div>
                </div>
                
                <div className="mb-12 relative z-10">
                   <p className="text-[13px] text-slate-300 leading-loose max-w-[220px]">
                      Suite 402, DLF Cyber City,<br />
                      Phase III, Sector 24,<br />
                      Gurugram, Haryana 122002
                   </p>
                </div>
                
                <div className="space-y-5 relative z-10">
                   <div className="flex items-center gap-4">
                      <Mail className="w-4 h-4 text-[#3edfa5]" />
                      <span className="text-[12px] font-medium text-slate-300">concierge@taxsafar.com</span>
                   </div>
                   <div className="flex items-center gap-4">
                      <Phone className="w-4 h-4 text-[#3edfa5]" />
                      <span className="text-[12px] font-medium text-slate-300">+91 124 459 2000</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Map Banner */}
          <div className="w-full h-[400px] rounded-2xl overflow-hidden relative shadow-md bg-slate-800 mb-20 group">
             {/* Using an abstract map layout image. A placeholder generic map texture mapping to the look */}
             <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop&grayscale=true" 
                  alt="Taxsafar HQ Map Location" 
                  className="w-full h-full object-cover mix-blend-overlay opacity-50 grayscale contrast-125" />
                  
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
             
             <div className="absolute bottom-8 left-8 bg-[#f8f9fc] p-6 rounded-lg shadow-2xl max-w-[260px] border border-white/50 z-10 transition-transform group-hover:-translate-y-2 group-hover:shadow-3xl">
                <div className="bg-[#E2F7EF] text-brand-green text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded inline-block mb-3">
                   ACTIVE NOW
                </div>
                <h4 className="text-[13px] font-bold text-[#132442] mb-1">TaxSafar FinCenter</h4>
                <p className="text-[9px] text-slate-500 mb-4">Open Mon-Fri: 9:00 AM - 6:00 PM IST</p>
                
                <a href="#" className="flex items-center gap-1 text-[9px] font-bold text-brand-green tracking-widest uppercase hover:text-green-700 transition">
                   GET DIRECTIONS <ArrowRight className="w-3 h-3" />
                </a>
             </div>
          </div>

          {/* Below Map Features */}
          <div className="grid md:grid-cols-3 gap-12 w-full max-w-6xl mx-auto mb-32 border-t border-slate-100 pt-16">
             <div className="flex flex-col items-start text-left group hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-[#E2F7EF] p-3 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                   <Headset className="w-5 h-5 text-brand-green" />
                </div>
                <h4 className="text-[12px] font-bold text-[#132442] mb-2 group-hover:text-brand-green transition-colors">Live Support</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed pr-6">
                   Dedicated account managers available for premium compliance partners.
                </p>
             </div>
             
             <div className="flex flex-col items-start text-left group hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-[#E2F7EF] p-3 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                   <FileText className="w-5 h-5 text-brand-green" />
                </div>
                <h4 className="text-[12px] font-bold text-[#132442] mb-2 group-hover:text-brand-green transition-colors">Resource Hub</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed pr-6">
                   Access our comprehensive library of tax guides and compliance whitepapers.
                </p>
             </div>
             
             <div className="flex flex-col items-start text-left group hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-[#E2F7EF] p-3 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                   <ShieldCheck className="w-5 h-5 text-brand-green" />
                </div>
                <h4 className="text-[12px] font-bold text-[#132442] mb-2 group-hover:text-brand-green transition-colors">Secure Portal</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed pr-6">
                   Upload and manage your documents via our encrypted client sanctuary.
                </p>
             </div>
          </div>
          
       </div>
    </div>
  );
}

{/* Helper Icon */}
function ChevronDownIcon(props) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
