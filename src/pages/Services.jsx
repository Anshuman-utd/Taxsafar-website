import React from 'react';
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, Building2, BookCheck, FileText, BadgeCheck } from 'lucide-react';
import taxsImg3 from '../assets/taxs-img3.avif';

export default function Services() {
  return (
    <div className="flex flex-col w-full bg-slate-50 min-h-screen">
      <section className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full pt-32">
         {/* Heading Section */}
         <div className="flex flex-col items-start mb-16 max-w-3xl">
            <div className="text-[10px] font-bold text-brand-green uppercase tracking-[0.2em] mb-4">OUR EXPERTISE</div>
            <h1 className="text-5xl md:text-[4.5rem] font-bold font-serif leading-[1.05] text-[#132442] tracking-tight mb-6">
               Precision in Every <span className="italic text-brand-green">Financial Detail.</span>
            </h1>
            <p className="text-[15px] text-slate-500 leading-relaxed max-w-lg">
               We bridge the gap between complex Indian compliance and seamless business growth through digital-first fiduciary services.
            </p>
         </div>

         {/* Masonry Grid */}
         <div className="grid md:grid-cols-2 gap-6 w-full">
            {/* Left Column */}
            <div className="flex flex-col gap-6">
               
               {/* GST Filing Card */}
               <div className="bg-white p-12 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col items-start bg-gradient-to-br from-white to-slate-50/50">
                  <div className="w-12 h-12 bg-[#E2F7EF] rounded-xl flex items-center justify-center mb-8 shadow-sm">
                     <FileText className="w-6 h-6 text-brand-green" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-[#132442] mb-4">GST Filing</h3>
                  <p className="text-[13px] text-slate-500 leading-relaxed mb-8 max-w-sm">
                     Comprehensive GST compliance from registration to monthly returns. We ensure your business stays 100% compliant with real-time tracking.
                  </p>
                  
                  <div className="space-y-4 mb-10 w-full">
                     <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-brand-green flex items-center justify-center shrink-0">
                           <Check className="w-2.5 h-2.5 text-white stroke-[3px]" />
                        </div>
                        <span className="text-[12px] text-slate-600 font-medium">GSTR-1, 3B & Annual Filing</span>
                     </div>
                     <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-brand-green flex items-center justify-center shrink-0">
                           <Check className="w-2.5 h-2.5 text-white stroke-[3px]" />
                        </div>
                        <span className="text-[12px] text-slate-600 font-medium">Input Tax Credit Reconciliation</span>
                     </div>
                  </div>
                  
                  <button className="text-[#132442] text-[13px] font-bold flex items-center gap-2 group mt-auto">
                     Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
               </div>

               {/* Company Registration Card */}
               <div className="bg-[#f8f9fc] p-10 rounded-2xl border border-slate-100 flex flex-col items-start hover:shadow-sm transition-shadow">
                  <div className="w-10 h-10 bg-white rounded shadow-sm flex items-center justify-center mb-6">
                     <Building2 className="w-5 h-5 text-[#132442]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#132442] mb-2">Company Registration</h3>
                  <p className="text-[12px] text-slate-500 leading-relaxed mb-6">
                     End-to-end incorporation for PVT LTD, LLP, and OPC with MCA compliance.
                  </p>
                  <button className="text-[9px] font-bold text-brand-green tracking-widest uppercase flex items-center gap-1 mt-auto hover:text-green-700 transition-colors">
                     REGISTER <ArrowUpRight className="w-3 h-3" />
                  </button>
               </div>

            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-6 pt-0 md:pt-12">
               
               {/* ITR Filing Card */}
               <div className="bg-[#f8f9fc] p-10 rounded-2xl border border-slate-100 flex flex-col items-start hover:shadow-sm transition-shadow">
                  <div className="w-10 h-10 bg-white rounded shadow-sm flex items-center justify-center mb-6">
                     <FileText className="w-5 h-5 text-[#132442]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#132442] mb-2">ITR Filing</h3>
                  <p className="text-[12px] text-slate-500 leading-relaxed mb-6">
                     Individual and corporate income tax planning optimized for maximum legal savings.
                  </p>
                  <button className="text-[9px] font-bold text-brand-green tracking-widest uppercase flex items-center gap-1 mt-auto hover:text-green-700 transition-colors">
                     SERVICES <ArrowUpRight className="w-3 h-3" />
                  </button>
               </div>

               {/* Statutory Auditing Card */}
               <div className="bg-[#0B152A] p-10 rounded-3xl shadow-xl flex flex-col items-start relative overflow-hidden h-full">
                  <div className="bg-[#1E293B] text-[8px] font-bold text-slate-300 uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-8">
                     PREMIUM ADVISORY
                  </div>
                  
                  <h3 className="text-[2rem] font-serif font-bold italic text-white mb-6 leading-tight pr-4">
                     Statutory & Internal Auditing
                  </h3>
                  <p className="text-[13px] text-slate-400 leading-relaxed mb-12 max-w-sm">
                     Maintaining financial integrity through rigorous auditing standards. Our experts provide insights beyond just compliance.
                  </p>
                  
                  <div className="w-full flex justify-between items-end mt-auto">
                     <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                           <img src="https://i.pravatar.cc/100?img=11" alt="auditor" className="w-8 h-8 rounded-full border border-[#0B152A] object-cover" />
                           <img src="https://i.pravatar.cc/100?img=12" alt="auditor" className="w-8 h-8 rounded-full border border-[#0B152A] object-cover" />
                        </div>
                        <div className="w-6 h-6 rounded-full bg-brand-green flex items-center justify-center text-[8px] font-bold text-white shadow-sm">
                           +12
                        </div>
                     </div>
                     <button className="bg-brand-green text-white text-[10px] font-bold px-4 py-2.5 rounded shadow-lg flex items-center gap-2 hover:bg-green-500 transition-colors">
                        Request Audit <BookCheck className="w-3.5 h-3.5" />
                     </button>
                  </div>
               </div>

            </div>
         </div>

         {/* Bottom Full-Width Section */}
         <div className="mt-24 md:mt-32 flex flex-col md:flex-row gap-16 items-center w-full">
            <div className="flex-1 space-y-6">
               <div className="border-l-[3.5px] border-brand-green pl-5 mb-8">
                  <h2 className="text-2xl font-bold text-[#132442]">Annual Compliance Shell</h2>
               </div>
               <p className="text-[14px] text-slate-500 leading-relaxed max-w-xl pb-4">
                  Our holistic monthly retainer covers everything from bookkeeping to TDS filings, ensuring you never face a late fee again. We act as your outsourced finance department.
               </p>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                  <div className="bg-[#f2f4f8] rounded-xl p-5 text-left flex flex-col justify-center">
                     <p className="text-lg font-bold text-[#132442] mb-1">100%</p>
                     <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">ACCURACY</p>
                  </div>
                  <div className="bg-[#f2f4f8] rounded-xl p-5 text-left flex flex-col justify-center">
                     <p className="text-lg font-bold text-[#132442] mb-1">24/7</p>
                     <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">SUPPORT</p>
                  </div>
                  <div className="bg-[#f2f4f8] rounded-xl p-5 text-left flex flex-col justify-center">
                     <p className="text-sm font-bold text-[#132442] mb-1">Encrypted</p>
                     <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">DATA STORAGE</p>
                  </div>
                  <div className="bg-[#f2f4f8] rounded-xl p-5 text-left flex flex-col justify-center">
                     <p className="text-sm font-bold text-[#132442] mb-1">Digital</p>
                     <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">VAULT ACCESS</p>
                  </div>
               </div>
            </div>
            
            <div className="flex-1 relative w-full flex justify-end min-h-[300px]">
               <div className="relative w-full shadow-2xl rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-[400px]">
                  <img src={taxsImg3} alt="Compliance Docs" className="absolute inset-0 w-full h-full object-cover" />
                  {/* Floating overlay badge */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="bg-white/10 backdrop-blur-md p-3 rounded-lg border border-white/20 shadow-2xl">
                        <BadgeCheck className="w-8 h-8 text-slate-200 fill-slate-800/80" />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
