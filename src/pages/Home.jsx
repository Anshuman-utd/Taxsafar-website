import React from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck, MessageCircle, Star, ChevronDown } from 'lucide-react';
import taxsImg1 from '../assets/taxs-img1.avif';
import taxsImg2 from '../assets/taxs-img2.avif';

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-slate-50 mt-10">
      {/* Hero Section */}
      <section className="px-6 md:px-12 py-16 md:py-24 w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center min-h-[calc(100vh-100px)]">
        <div className="flex-1 space-y-8 flex flex-col justify-center max-w-xl">
          <div className="inline-flex flex-row items-center gap-2 px-3 py-1.5 bg-[#E2F7EF] text-brand-green font-bold text-[10px] uppercase tracking-wider rounded w-fit whitespace-nowrap">
            <ShieldCheck className="w-3 h-3" />
            TRUSTED BY 500+ TAXPAYERS
          </div>
          <h1 className="text-5xl md:text-[4.5rem] font-bold font-serif leading-[1.05] text-[#132442] tracking-tight">
            Simplify Your <br /> 
            <span className="text-brand-green italic">Taxes</span> with Experts
          </h1>
          <p className="text-[17px] text-slate-600 max-w-[420px] leading-relaxed">
            India's most trusted digital fiduciary service. We combine high-end advisory with seamless technology to manage your GST, ITR, and Corporate compliance.
          </p>
          <div className="flex flex-wrap gap-4 items-center pt-2">
             <button className="bg-[#111A2D] text-white px-8 py-3.5 text-sm font-semibold hover:bg-brand-blue-light transition-all flex items-center gap-2 group rounded-md">
               Get Started
               <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
             </button>
             <button className="px-8 py-3.5 text-sm font-semibold bg-[#EAECEE] text-slate-800 hover:bg-slate-200 transition-all rounded-md">
               Book Consultation
             </button>
          </div>
          
          <div className="pt-6 flex flex-col items-start gap-2">
             <div className="flex text-brand-green gap-1">
                <Star fill="currentColor" className="w-4 h-4" />
                <Star fill="currentColor" className="w-4 h-4" />
                <Star fill="currentColor" className="w-4 h-4" />
                <Star fill="currentColor" className="w-4 h-4" />
                <Star fill="currentColor" className="w-4 h-4" />
             </div>
             <div className="flex items-center gap-6">
                <span className="font-semibold text-[13px] text-brand-blue">4.9/5 Rating</span>
                <div className="flex -space-x-2">
                   <img src="https://i.pravatar.cc/100?img=1" alt="user" className="w-8 h-8 rounded-full border border-white object-cover shadow-sm bg-slate-200" />
                   <img src="https://i.pravatar.cc/100?img=2" alt="user" className="w-8 h-8 rounded-full border border-white object-cover shadow-sm bg-slate-300" />
                   <img src="https://i.pravatar.cc/100?img=3" alt="user" className="w-8 h-8 rounded-full border border-white object-cover shadow-sm bg-brand-blue text-white flex items-center justify-center text-[10px]" />
                </div>
             </div>
          </div>
        </div>
        <div className="flex-1 relative w-full h-full flex justify-center py-6 md:py-0">
           <img src={taxsImg1} alt="Taxsafar office" className="w-full max-w-[500px] h-[550px] rounded-3xl shadow-xl object-cover object-center relative z-10" />
           {/* Floating UI Element */}
           <div className="absolute bottom-10 left-0 md:-left-8 z-20 bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] flex items-center gap-4 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-default ring-1 ring-white/50">
              <div className="bg-[#E2F7EF] p-3 rounded-full text-brand-green">
                 <MessageCircle className="w-5 h-5 fill-brand-green text-white" />
              </div>
              <div className="pr-4">
                 <p className="text-[10px] text-slate-500 mb-0 font-medium">Successful filings</p>
                 <p className="text-xl font-bold text-brand-blue tracking-tight">₹1,24,500+</p>
              </div>
           </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-slate-50 py-24 px-6 md:px-12 w-full max-w-7xl mx-auto">
         <div className="flex flex-col text-left">
            <div className="text-[9px] font-bold text-brand-green tracking-[0.25em] mb-4 uppercase">OUR EXPERTISE</div>
            <h2 className="text-[2.2rem] font-bold font-serif mb-12 text-[#132442]">Comprehensive Compliance Solutions</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
               {[
                 {
                   icon: (
                     <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center mb-6">
                        <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                     </div>
                   ),
                   title: "GST Compliance",
                   desc: "End-to-end GST registration, monthly filing, and reconciliation services for growing businesses."
                 },
                 {
                   icon: (
                     <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center mb-6">
                        <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                     </div>
                   ),
                   title: "Income Tax Returns",
                   desc: "Expert reviewed ITR filing for individuals, freelancers, and businesses to maximize your tax savings."
                 },
                 {
                   icon: (
                     <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center mb-6">
                        <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                     </div>
                   ),
                   title: "Company Registration",
                   desc: "Kickstart your dream. Fast-track Private Limited, LLP, or One Person Company incorporation."
                 }
               ].map((svc, i) => (
                 <div key={i} className="bg-white p-8 rounded-xl border border-slate-100 flex flex-col group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="group-hover:scale-110 transition-transform duration-300 origin-left">
                       {svc.icon}
                    </div>
                    <h3 className="text-sm font-bold mb-3 text-brand-blue">{svc.title}</h3>
                    <p className="text-slate-500 mb-8 text-[13px] leading-relaxed flex-grow">{svc.desc}</p>
                    <button className="text-brand-green font-semibold text-xs flex items-center gap-1 group-hover:text-green-600 transition-all w-fit">
                       Learn More <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Journey Section */}
      <section className="py-24 px-6 md:px-12 w-full bg-slate-50 border-t border-slate-100/50">
         <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-[1.8rem] font-bold font-serif mb-4 text-[#132442]">The TaxSafar Journey</h2>
            <p className="text-slate-500 mb-16 text-[13px]">Simple, secure, and completely paperless 3-step process.</p>
            
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative cursor-default">
               <div className="flex flex-col items-center flex-1 text-center group px-4 transition-transform duration-300 hover:-translate-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#0E1A33] text-white flex items-center justify-center text-sm font-bold mb-5 shadow-sm group-hover:bg-brand-green group-hover:scale-110 transition-all duration-300 ring-4 ring-transparent group-hover:ring-brand-green/20">1</div>
                  <h4 className="font-bold mb-2 text-sm text-[#0E1A33]">Upload Documents</h4>
                  <p className="text-slate-500 text-[12px] leading-relaxed">Securely upload your financial documents via our encrypted dashboard or WhatsApp.</p>
               </div>
               
               <div className="flex flex-col items-center flex-1 text-center group px-4 transition-transform duration-300 hover:-translate-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#0f9d58] text-white flex items-center justify-center text-sm font-bold mb-5 shadow-sm group-hover:bg-[#0E1A33] group-hover:scale-110 transition-all duration-300 ring-4 ring-transparent group-hover:ring-[#0E1A33]/20">2</div>
                  <h4 className="font-bold mb-2 text-sm text-[#0E1A33]">Expert Review</h4>
                  <p className="text-slate-500 text-[12px] leading-relaxed">Our qualified CAs review your data and identify legal tax-saving opportunities.</p>
               </div>
               
               <div className="flex flex-col items-center flex-1 text-center group px-4 transition-transform duration-300 hover:-translate-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#0E1A33] text-white flex items-center justify-center text-sm font-bold mb-5 shadow-sm group-hover:bg-brand-green group-hover:scale-110 transition-all duration-300 ring-4 ring-transparent group-hover:ring-brand-green/20">3</div>
                  <h4 className="font-bold mb-2 text-sm text-[#0E1A33]">Compliance Ready</h4>
                  <p className="text-slate-500 text-[12px] leading-relaxed">We file your returns and provide you with the filing acknowledgment instantly.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#0B152A] py-0 px-0 w-full overflow-hidden">
         <div className="flex flex-col md:flex-row w-full max-w-[1400px] mx-auto min-h-[500px]">
            <div className="flex-1 px-8 py-20 md:p-24 flex flex-col justify-center relative">
               <h2 className="text-3xl md:text-[2.2rem] font-bold font-serif mb-12 leading-tight text-white max-w-sm">
                 Hear from our <span className="text-brand-green">satisfied</span> clients
               </h2>
                 <div className="bg-[#121E38] rounded-xl relative p-8 shadow-2xl max-w-md hover:shadow-brand-green/10 transition-shadow duration-500">
                  <div className="text-5xl text-[#1E3052] font-serif absolute -top-1 left-4">"</div>
                  <p className="text-[14px] italic leading-relaxed mb-6 font-serif relative z-10 text-slate-300">
                     "TaxSafar has completely transformed how I manage my freelance taxes. No more last-minute panic or complex forms. Their CA support is top-notch."
                  </p>
                  <div className="flex items-center gap-3 relative z-10">
                     <img src="https://i.pravatar.cc/150?img=47" alt="Ananya Sharma" className="w-9 h-9 rounded-full object-cover border border-slate-600 hover:border-brand-green transition-colors duration-300" />
                     <div>
                        <p className="font-bold text-white text-[12px]">Ananya Sharma</p>
                        <p className="text-brand-green text-[9px] tracking-widest uppercase mt-[1px]">FREELANCER</p>
                     </div>
                  </div>
               </div>
            </div>
            <div className="flex-1 relative md:py-16 md:pr-16 w-full flex items-center justify-center min-h-[350px] group">
               <img src={taxsImg2} alt="Satisfied clients" className="w-full h-full max-h-[400px] object-cover rounded-2xl shadow-xl relative z-10 group-hover:scale-105 transition-transform duration-700 ease-out" />
            </div>
         </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 md:px-12 w-full bg-white flex justify-center">
         <div className="w-full max-w-3xl flex flex-col items-center">
            <h2 className="text-[1.8rem] font-bold font-serif mb-3 text-center text-[#132442]">Frequently Asked Questions</h2>
            <p className="text-center text-slate-500 mb-12 text-sm">Everything you need to know about our tax services.</p>
            <div className="space-y-3 w-full">
               {[
                 { q: "How long does it take to file my ITR?", a: "Typically, once all documents are uploaded, our experts review and file your returns within 24-48 business hours." },
                 { q: "Is my financial data secure?", a: "Yes, we use bank-level encryption to store and transmit your sensitive financial information." },
                 { q: "Can I talk to a CA directly?", a: "Yes, our paid plans include dedicated consultation with our expert Chartered Accountants." }
               ].map((faq, i) => (
                 <div key={i} className="bg-[#f8f9fc] rounded p-5 cursor-pointer group hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-slate-100">
                    <div className="flex justify-between items-center">
                       <h4 className="font-bold text-[13px] text-[#132442] group-hover:text-brand-green transition-colors">{faq.q}</h4>
                       <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${i === 0 ? 'rotate-180 text-brand-green' : 'group-hover:text-brand-green'}`} />
                    </div>
                    {i === 0 && (
                       <p className="mt-3 text-slate-500 text-[12px] leading-relaxed">
                          {faq.a}
                       </p>
                    )}
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
