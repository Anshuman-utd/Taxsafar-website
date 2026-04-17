import React from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, Headset } from 'lucide-react';

export default function Auth() {
  return (
    <div className="flex w-full min-h-screen bg-white">
       {/* Left brand side */}
       <div className="hidden lg:flex w-[45%] bg-[#0B152A] text-white p-16 flex-col justify-between relative shadow-2xl z-10">
          <div className="relative z-10">
             <div className="text-2xl font-bold font-serif italic tracking-tight mb-28">TaxSafar</div>
             
             <h2 className="text-white font-serif font-bold leading-[1.1] mb-6">
                Your digital <br/>
                <span className="text-[#3edfa5] italic font-serif">fiduciary</span> partner.
             </h2>
             
             <p className="text-slate-400 text-[15px] max-w-sm leading-relaxed">
                Experience the precision of high-end private banking combined with the agility of modern fintech. Tax compliance, reimagined for the ambitious.
             </p>
             
             <div className="w-full max-w-sm h-px bg-white/10 my-10"></div>
             
             <div className="flex gap-16 relative z-10">
                <div>
                   <p className="text-2xl font-bold mb-1.5">₹500Cr+</p>
                   <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">TAXES OPTIMIZED</p>
                </div>
                <div>
                   <p className="text-2xl font-bold mb-1.5">99.9%</p>
                   <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">COMPLIANCE RATE</p>
                </div>
             </div>
          </div>
          
          <div className="relative z-10">
             <p className="text-[10px] text-slate-600">
                © 2024 TaxSafar Fintech. Precision in every calculation.
             </p>
          </div>
          
          {/* Subtle gradient overlay to mimic image depth */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0B152A] to-[#122345] opacity-50 z-0"></div>
       </div>

       {/* Right auth side */}
       <div className="flex-1 bg-white flex flex-col justify-center items-center p-6 relative">
          <div className="w-full max-w-[420px]">
             <div className="mb-10">
                <h3 className="text-3xl font-bold text-[#132442] mb-3">
                   Welcome Back
                </h3>
                <p className="text-slate-500 text-[14px]">
                   Secure access to your tax dashboard.
                </p>
             </div>

             <form className="space-y-6">
                <div className="space-y-2 relative">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">EMAIL ADDRESS</label>
                   <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                         <Mail className="w-4 h-4 text-slate-400" />
                      </div>
                      <input type="email" className="w-full pl-11 pr-4 py-3.5 rounded border border-slate-200 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/30 transition-all duration-300 bg-white text-sm" placeholder="name@company.com" />
                   </div>
                </div>
                
                <div className="space-y-2 relative">
                   <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">PASSWORD</label>
                      <a href="#" className="text-[11px] text-brand-green font-bold hover:underline">Forgot?</a>
                   </div>
                   <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                         <Lock className="w-4 h-4 text-slate-400" />
                      </div>
                      <input type="password" className="w-full pl-11 pr-4 py-3.5 rounded border border-slate-200 focus:border-[#3edfa5] focus:outline-none focus:ring-4 focus:ring-[#3edfa5]/10 transition-all duration-500 bg-white text-sm tracking-widest" placeholder="••••••••" />
                   </div>
                </div>

                <div className="pt-2">
                   <button type="button" className="w-full py-3.5 bg-[#132442] text-white rounded font-bold hover:bg-[#1C355E] hover:shadow-lg hover:shadow-[#132442]/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 text-sm group">
                      Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>
                
                <div className="relative my-8 flex items-center justify-center">
                   <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200"></div>
                   </div>
                   <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-[9px] font-bold text-slate-400 uppercase tracking-widest">OR CONTINUE WITH</span>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <button type="button" className="w-full py-3 rounded border border-slate-200 font-bold text-xs flex items-center justify-center gap-3 hover:bg-slate-50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-[#132442]">
                      <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" fill="currentColor"/></svg>
                      Google
                   </button>
                   <button type="button" className="w-full py-3 rounded border border-slate-200 font-bold text-xs flex items-center justify-center gap-3 hover:bg-slate-50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-[#132442]">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12,2C6.477,2,2,6.477,2,12s4.477,10,10,10s10-4.477,10-10S17.523,2,12,2z M12,18c-3.309,0-6-2.691-6-6s2.691-6,6-6 s6,2.691,6,6S15.309,18,12,18z M12,8c-2.206,0-4,1.794-4,4s1.794,4,4,4s4-1.794,4-4S14.206,8,12,8z M12,14c-1.103,0-2-0.897-2-2 s0.897-2,2-2s2,0.897,2,2S13.103,14,12,14z"/></svg>
                      Passkey
                   </button>
                </div>
                
                <div className="pt-6 text-center">
                   <p className="text-[12px] text-slate-500">
                      Don't have an account? <a href="#" className="text-[#3edfa5] font-bold hover:underline">Create your secure profile</a>
                   </p>
                </div>
             </form>
          </div>

          <div className="absolute bottom-6 right-6 hidden md:flex items-center gap-6">
             <div className="flex items-center gap-1.5 text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                <ShieldCheck className="w-3 h-3" /> ISO 27001
             </div>
             <div className="flex items-center gap-1.5 text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                <ShieldCheck className="w-3 h-3" /> AES-256
             </div>
             <div className="flex items-center gap-1.5 text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                <ShieldCheck className="w-3 h-3" /> GDPR READY
             </div>
             
             <div className="ml-4 w-10 h-10 bg-[#0f9d58] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer text-white">
                <Headset className="w-4 h-4" />
             </div>
          </div>
       </div>
    </div>
  )
}
