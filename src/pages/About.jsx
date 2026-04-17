import React from 'react';
import officeHallway from '../assets/office_hallway.png';
import taxsImg3 from '../assets/taxs-img3.avif';
import { Target, Rocket, Shield, Zap, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col w-full bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center min-h-[calc(100vh-120px)]">
        <div className="flex-1 space-y-6 max-w-xl">
           <div className="text-[9px] font-bold text-brand-green uppercase tracking-[0.2em] mb-2">OUR HERITAGE</div>
           <h1 className="text-5xl md:text-[4rem] font-bold font-serif leading-[1.05] text-[#132442] tracking-tight">
             The Evolution of <br />
             <span className="italic">Digital Fiduciary.</span>
           </h1>
           <p className="text-[15px] text-slate-500 leading-relaxed max-w-md pt-2">
             TaxSafar was born from a simple realization: financial compliance shouldn't be a source of anxiety, it should be a foundation for growth. We combine centuries of professional trust with modern technical precision.
           </p>
           <div className="flex gap-16 pt-8">
              <div>
                 <p className="text-3xl font-bold text-[#132442] mb-1">15+</p>
                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">YEARS EXPERIENCE</p>
              </div>
              <div>
                 <p className="text-3xl font-bold text-[#132442] mb-1">50k+</p>
                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">CLIENTS SERVED</p>
              </div>
           </div>
        </div>
        <div className="flex-1 relative w-full flex justify-end">
           <div className="relative w-full max-w-[480px]">
              <img src={officeHallway} alt="Office Hallway" className="w-full h-[600px] object-cover rounded-xl shadow-2xl relative z-10 block" />
              <div className="absolute -bottom-8 -left-12 bg-white/90 backdrop-blur-md p-6 rounded-lg shadow-xl z-20 max-w-[280px]">
                 <p className="text-slate-600 italic font-serif text-[15px] leading-relaxed mb-4 text-[#132442]">"We don't just file taxes; we safeguard your financial legacy through proactive compliance."</p>
                 <p className="text-[8px] font-bold text-brand-green uppercase tracking-widest">— THE TAXSAFAR PROMISE</p>
              </div>
           </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-6 md:px-12 w-full flex justify-center">
         <div className="max-w-7xl mx-auto w-full space-y-6">
            <div className="grid md:grid-cols-2 gap-6 w-full">
               <div className="bg-white p-12 rounded-xl shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)] border border-slate-100/50 flex flex-col justify-start hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-full bg-[#E2F7EF] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                     <Target className="w-5 h-5 text-brand-green" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-[#132442] mb-4">Our Vision</h2>
                  <p className="text-[13px] leading-relaxed text-slate-500 group-hover:text-slate-600 transition-colors">
                    To be the global benchmark for digital financial stewardship, where technology serves as a transparent bridge between citizens and complex tax ecosystems. We envision a future where financial compliance is invisible, intuitive, and empowering.
                  </p>
               </div>
               <div className="bg-[#101A32] p-12 rounded-xl shadow-xl flex flex-col justify-start hover:shadow-2xl hover:shadow-[#101A32]/30 hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 blur-[80px] rounded-full pointer-events-none group-hover:bg-white/10 transition-colors duration-700"></div>
                  <div className="mb-6 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 relative z-10">
                     <Rocket className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-white mb-4 relative z-10">The Mission</h2>
                  <p className="text-[13px] leading-relaxed text-slate-300 group-hover:text-white transition-colors relative z-10">
                    Leveraging deep domain expertise and cutting-edge engineering to simplify tax filing, strategic financial planning, and cross-border compliance for the modern professional.
                  </p>
               </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 w-full pt-4">
               <div className="bg-white p-8 rounded-xl border-l-[3px] border-brand-green shadow-sm text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                  <h3 className="text-[10px] font-bold text-[#132442] uppercase tracking-widest mb-3 group-hover:text-brand-green transition-colors">INTEGRITY FIRST</h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed">We operate with radical transparency, ensuring our clients always understand the 'why' behind the 'what'.</p>
               </div>
               <div className="bg-white p-8 rounded-xl border-l-[3px] border-brand-blue shadow-sm text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                  <h3 className="text-[10px] font-bold text-[#132442] uppercase tracking-widest mb-3 group-hover:text-brand-blue transition-colors">ENGINEERED CLARITY</h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed">Our algorithms are programmed with one goal: pure maximum financial optimization within legal bounds.</p>
               </div>
               <div className="bg-white p-8 rounded-xl border-l-[3px] border-slate-200 shadow-sm text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 hover:border-slate-400 group">
                  <h3 className="text-[10px] font-bold text-[#132442] uppercase tracking-widest mb-3 group-hover:text-slate-700 transition-colors">PROACTIVE</h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed">Continuous refinement of our tech stack to anticipate regulatory changes before they happen.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-6 md:px-12 w-full max-w-7xl mx-auto bg-white flex flex-col md:flex-row items-center gap-16 rounded-2xl shadow-sm border border-slate-100">
         <div className="flex-1 w-full flex justify-center">
            <img src={taxsImg3} alt="Financial Documents" className="w-full max-w-md h-[450px] object-cover rounded-xl shadow-lg" />
         </div>
         <div className="flex-1 space-y-8 max-w-md">
            <h2 className="text-[2.2rem] font-bold font-serif leading-[1.1] text-[#132442]">What it means to be a <br /><span className="italic">Digital Fiduciary.</span></h2>
            
            <div className="space-y-6">
               <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#E2F7EF] flex items-center justify-center shrink-0 mt-1">
                     <Shield className="w-4 h-4 text-brand-green" />
                  </div>
                  <div>
                     <h3 className="text-sm font-bold text-[#132442] mb-1.5">Legal Compliance</h3>
                     <p className="text-[12px] text-slate-500 leading-relaxed">Strict adherence to the latest tax codes and financial regulations, updated in real-time.</p>
                  </div>
               </div>
               
               <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#E2F7EF] flex items-center justify-center shrink-0 mt-1">
                     <Shield className="w-4 h-4 text-brand-green" />
                  </div>
                  <div>
                     <h3 className="text-sm font-bold text-[#132442] mb-1.5">Data Sovereignty</h3>
                     <p className="text-[12px] text-slate-500 leading-relaxed">Your data is yours. We employ military-grade encryption to ensure privacy is never compromised.</p>
                  </div>
               </div>
               
               <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#E2F7EF] flex items-center justify-center shrink-0 mt-1">
                     <Target className="w-4 h-4 text-brand-green" />
                  </div>
                  <div>
                     <h3 className="text-sm font-bold text-[#132442] mb-1.5">Unbiased Advice</h3>
                     <p className="text-[12px] text-slate-500 leading-relaxed">Our recommendations are driven by data and fiduciary duty, not by third-party commissions.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Team / Leadership */}
      <section className="bg-slate-50 py-32 px-6">
         <div className="max-w-6xl mx-auto flex flex-col items-center">
            <div className="text-center mb-16">
               <div className="text-[9px] font-bold text-brand-green uppercase tracking-[0.2em] mb-4">OUR LEADERSHIP</div>
               <h2 className="text-4xl font-serif font-bold text-[#132442] italic tracking-tight mb-4">Guiding Spirits</h2>
               <p className="text-slate-500 text-[13px] max-w-sm mx-auto leading-relaxed">A diverse collective of chartered accountants, data scientists, and legal experts united by a common goal.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 w-full">
               {[
                 { 
                   name: "Vikram Malhotra", 
                   title: "FOUNDER & MANAGING DIRECTOR", 
                   exp: "20+ years in international taxation and corporate restructuring. Former lead at Global Players.",
                   img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop"
                 },
                 { 
                   name: "Dr. Sarah Jenkins", 
                   title: "CHIEF TECHNOLOGY OFFICER", 
                   exp: "PhD in Computational Finance. Specialist in AI-driven risk modeling and blockchain security.",
                   img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
                 },
                 { 
                   name: "Ananya Rao", 
                   title: "HEAD OF PRODUCT STRATEGY", 
                   exp: "Focused on creating human-centric digital experiences for complex financial data systems.",
                   img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop"
                 }
               ].map((member, i) => (
                 <div key={i} className="flex flex-col text-left group bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-500">
                    <div className="w-full h-72 bg-slate-200 overflow-hidden relative">
                       <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale mix-blend-multiply opacity-90 group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700 ease-out flex-shrink-0" />
                    </div>
                    <div className="p-6">
                       <h3 className="text-lg font-serif font-bold text-[#132442] mb-1 group-hover:text-brand-green transition-colors">{member.name}</h3>
                       <p className="text-[9px] font-bold text-brand-green uppercase tracking-widest mb-3">{member.title}</p>
                       <p className="text-slate-500 text-[11px] leading-relaxed relative z-10">{member.exp}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0B152A] py-20 px-6 text-center w-full mt-auto">
         <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-8">
            Ready to experience the future of <span className="italic text-slate-300">fiduciary care?</span>
         </h2>
         <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-brand-green text-white px-8 py-3 text-[10px] font-bold uppercase tracking-widest rounded shadow-lg hover:bg-green-500 transition-colors">
               Start Your Journey
            </button>
            <button className="bg-transparent border border-slate-600 text-white px-8 py-3 text-[10px] font-bold uppercase tracking-widest rounded hover:bg-slate-800 transition-colors">
               Speak With An Advisor
            </button>
         </div>
      </section>
    </div>
  );
}
