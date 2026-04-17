import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

export default function Pricing() {
  const [billing, setBilling] = useState('monthly');

  return (
    <div className="flex flex-col w-full py-20 px-6 max-w-7xl mx-auto items-center">
       <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 text-center max-w-2xl">
          Plans designed for financial tranquility.
       </h1>
       <p className="text-lg text-slate-600 text-center mb-10 max-w-2xl">
          Choose the level of fiduciary care your business deserves. From individual filings to enterprise-grade compliance management.
       </p>
       
       <div className="flex items-center gap-4 mb-16 bg-slate-100 p-1.5 rounded-full">
          <button 
             onClick={() => setBilling('monthly')}
             className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${billing === 'monthly' ? 'bg-white shadow border border-slate-200' : 'text-slate-500'}`}>
             Monthly
          </button>
          <button 
             onClick={() => setBilling('yearly')}
             className={`px-6 py-2 flex items-center gap-2 rounded-full text-sm font-medium transition-colors ${billing === 'yearly' ? 'bg-white shadow border border-slate-200' : 'text-slate-500'}`}>
             Yearly <span className="bg-brand-green-light text-brand-green text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Save 20%</span>
          </button>
       </div>

       <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl mb-24">
          {[
            { name: "Basic", price: billing === 'monthly' ? "1,499" : "1,199", desc: "For freelancers and solopreneurs needing simple filings.", btn: "Start Basic", outline: true },
            { name: "Pro", price: billing === 'monthly' ? "4,999" : "3,999", desc: "For growing businesses requiring GST and ITR.", bg: true, btn: "Get Pro Plan", outline: false },
            { name: "Enterprise", price: "Custom", sub: "Billed annually", desc: "For large scale LLPs and Private Limiteds. Dedicated CA.", btn: "Contact Sales", outline: true }
          ].map((plan, i) => (
             <div key={i} className={`p-8 rounded-3xl transition-all duration-300 cursor-default group ${plan.bg ? 'bg-brand-blue text-white shadow-2xl scale-105 hover:scale-110 hover:shadow-brand-blue/30 relative z-10' : 'bg-white border border-slate-200 hover:-translate-y-2 hover:shadow-xl hover:border-brand-green/30'}`}>
                {plan.bg && <div className="absolute top-0 right-8 bg-brand-green text-white text-xs font-bold px-3 py-1 rounded-b-xl uppercase tracking-wider animate-pulse">Most Popular</div>}
                
                <h3 className={`text-xl font-bold mb-2 ${plan.bg ? 'text-brand-green' : 'text-slate-800'}`}>{plan.name}</h3>
                <div className="mb-4">
                   <span className="text-sm font-bold align-top mt-1 inline-block">₹</span>
                   <span className="text-5xl font-bold">{plan.price}</span>
                   {plan.price !== 'Custom' && <span className={`text-sm ${plan.bg ? 'text-slate-300' : 'text-slate-500'}`}>/mo</span>}
                   {plan.sub && <span className="block text-sm text-slate-500 mt-1">{plan.sub}</span>}
                </div>
                <p className={`text-sm mb-8 ${plan.bg ? 'text-slate-300' : 'text-slate-600'}`}>{plan.desc}</p>
                
                <ul className="space-y-4 mb-8 text-sm">
                   <li className="flex items-center gap-3"><Check className={`w-5 h-5 ${plan.bg ? 'text-brand-green' : 'text-brand-blue'}`} /> ITR-1 to ITR-4 Filing</li>
                   <li className="flex items-center gap-3"><Check className={`w-5 h-5 ${plan.bg ? 'text-brand-green' : 'text-brand-blue'}`} /> Standard Email Support</li>
                   {i > 0 ? (
                      <li className="flex items-center gap-3"><Check className={`w-5 h-5 ${plan.bg ? 'text-brand-green' : 'text-brand-blue'}`} /> Monthly GST (GSTR-1, 3B)</li>
                   ) : (
                      <li className="flex items-center gap-3 opacity-50"><X className="w-5 h-5" /> Monthly GST (GSTR-1, 3B)</li>
                   )}
                   {i > 1 ? (
                      <li className="flex items-center gap-3"><Check className={`w-5 h-5 ${plan.bg ? 'text-brand-green' : 'text-brand-blue'}`} /> Dedicated Compliance Officer</li>
                   ) : (
                      <li className="flex items-center gap-3 opacity-50"><X className="w-5 h-5" /> Dedicated Compliance Officer</li>
                   )}
                </ul>

                <button className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${plan.bg ? 'bg-brand-green text-white hover:shadow-lg hover:shadow-brand-green/30 hover:-translate-y-1' : 'bg-slate-100 hover:bg-slate-200 text-brand-blue hover:shadow-md hover:-translate-y-1'}`}>
                   {plan.btn}
                </button>
             </div>
          ))}
       </div>

       {/* Compare Features Section */}
       <div className="w-full max-w-5xl">
          <h2 className="text-3xl font-serif font-bold mb-8 text-center md:text-left">Compare Features</h2>
          <div className="overflow-x-auto w-full">
             <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200">
                   <tr>
                      <th className="py-4 px-6 font-bold text-slate-800">Features</th>
                      <th className="py-4 px-6 font-bold text-slate-800 text-center">Basic</th>
                      <th className="py-4 px-6 font-bold text-brand-blue text-center">Pro</th>
                      <th className="py-4 px-6 font-bold text-slate-800 text-center">Enterprise</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                   {[
                     { feature: "ITR Filing", b: "ITR-1 only", p: "All Individual Forms", e: "Corporate & LLP" },
                     { feature: "GST Registration", b: <X className="w-4 h-4 mx-auto text-slate-300" />, p: <Check className="w-4 h-4 mx-auto text-brand-green" />, e: <Check className="w-4 h-4 mx-auto text-brand-green" /> },
                     { feature: "Dedicated CMA", b: <X className="w-4 h-4 mx-auto text-slate-300" />, p: <X className="w-4 h-4 mx-auto text-slate-300" />, e: <Check className="w-4 h-4 mx-auto text-brand-green" /> },
                     { feature: "API Access", b: <X className="w-4 h-4 mx-auto text-slate-300" />, p: "Read Only", e: "Full Read/Write" }
                   ].map((row, i) => (
                      <tr key={i} className="hover:bg-brand-green/5 transition-colors duration-200">
                         <td className="py-4 px-6 font-medium text-slate-700">{row.feature}</td>
                         <td className="py-4 px-6 text-center text-slate-600">{row.b}</td>
                         <td className="py-4 px-6 text-center font-medium text-brand-blue">{row.p}</td>
                         <td className="py-4 px-6 text-center text-slate-600">{row.e}</td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
       </div>

    </div>
  )
}
