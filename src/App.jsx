import { BrowserRouter as Router, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Auth from './pages/Auth';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-brand-green border-b-[1.5px] border-brand-green pb-1 transition-colors"
      : "hover:text-brand-green transition-colors pb-1";

  const mobileNavLinkClass = ({ isActive }) =>
    isActive
      ? "block text-brand-green font-bold text-lg border-l-4 border-brand-green pl-4 py-2 bg-brand-green/5 transition-all"
      : "block text-slate-500 hover:text-brand-green hover:bg-slate-50 font-medium text-lg pl-4 py-2 transition-all";

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-white font-sans overflow-x-hidden">
        <header className="bg-white border-b border-gray-100 py-4 px-6 md:px-12 fixed w-full top-0 z-50 transition-all duration-300">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold font-serif text-[#132442] italic tracking-tight flex items-center hover:opacity-80 transition-opacity">TaxSafar</Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-8 text-[10px] font-bold text-slate-400 tracking-widest uppercase">
              <NavLink to="/" end className={navLinkClass}>HOME</NavLink>
              <NavLink to="/services" className={navLinkClass}>SERVICES</NavLink>
              <NavLink to="/about" className={navLinkClass}>ABOUT US</NavLink>
              <NavLink to="/pricing" className={navLinkClass}>PRICING</NavLink>
              <NavLink to="/contact" className={navLinkClass}>CONTACT</NavLink>
            </nav>
            
            <div className="hidden md:flex items-center gap-4">
               <Link to="/login" className="px-5 py-2 text-[11px] uppercase font-bold text-slate-500 hover:text-brand-blue transition-colors tracking-widest hover:bg-slate-50 rounded">Login</Link>
               <Link to="/login" className="px-6 py-2.5 text-[11px] uppercase tracking-widest font-bold bg-[#111A2D] text-white rounded hover:bg-brand-blue transition-transform hover:scale-[1.02] active:scale-95 shadow-sm">Sign up</Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-slate-600 hover:text-brand-green transition-colors focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation Dropdown */}
          <div className={`md:hidden absolute top-[73px] left-0 w-full bg-white border-b border-gray-100 shadow-xl transition-all duration-300 ease-in-out origin-top ${isMobileMenuOpen ? "opacity-100 scale-y-100 visible h-auto pb-6" : "opacity-0 scale-y-0 invisible h-0"}`}>
            <nav className="flex flex-col gap-2 p-6">
              <NavLink to="/" end className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Home</NavLink>
              <NavLink to="/services" className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Services</NavLink>
              <NavLink to="/about" className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)}>About Us</NavLink>
              <NavLink to="/pricing" className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Pricing</NavLink>
              <NavLink to="/contact" className={mobileNavLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Contact</NavLink>
              
              <div className="flex flex-col gap-3 mt-6 pt-6 border-t border-slate-100">
                 <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="px-5 py-3 text-center text-sm uppercase font-bold text-slate-600 border border-slate-200 rounded hover:bg-slate-50 transition-colors tracking-widest">Login</Link>
                 <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="px-6 py-3 text-center text-sm uppercase tracking-widest font-bold bg-[#111A2D] text-white rounded hover:bg-brand-blue transition-colors shadow-sm">Sign up</Link>
              </div>
            </nav>
          </div>
        </header>
        
        <main className="flex-grow pt-[73px] flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Auth />} />
          </Routes>
        </main>
        
        <footer className="bg-white py-16 px-6 md:px-12 border-t border-slate-100 mt-auto">
           <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div className="col-span-1 md:col-span-1 border-b md:border-b-0 pb-8 md:pb-0">
                 <Link to="/" className="text-xl font-bold font-serif text-[#132442] mb-4 block">TaxSafar</Link>
                 <p className="text-slate-400 text-[11px] mb-6 max-w-[180px] leading-relaxed">
                    Elevating tax compliance to a fine art through technology and trust.
                 </p>
                 <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 hover:bg-brand-green text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center justify-center shadow-sm">
                       <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-slate-100 hover:bg-brand-green text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center justify-center shadow-sm">
                       <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                    </div>
                 </div>
              </div>
              <div className="md:justify-self-center">
                 <h4 className="font-bold text-[#132442] mb-5 font-sans text-[10px] uppercase tracking-widest">Explore</h4>
                 <ul className="space-y-3 pl-0 text-[11px] text-slate-500">
                    <li><Link to="/services" className="hover:text-brand-green transition-colors">Services</Link></li>
                    <li><Link to="/guides" className="hover:text-brand-green transition-colors">Tax Guides</Link></li>
                    <li><Link to="/compliance" className="hover:text-brand-green transition-colors">Compliance</Link></li>
                 </ul>
              </div>
              <div className="md:justify-self-center">
                 <h4 className="font-bold text-[#132442] mb-5 font-sans text-[10px] uppercase tracking-widest">Company</h4>
                 <ul className="space-y-3 pl-0 text-[11px] text-slate-500">
                    <li><Link to="/about" className="text-brand-green hover:text-brand-green transition-colors font-bold">About Us</Link></li>
                    <li><Link to="/careers" className="hover:text-brand-green transition-colors">Careers</Link></li>
                    <li><Link to="/support" className="hover:text-brand-green transition-colors">Support</Link></li>
                 </ul>
              </div>
              <div className="md:justify-self-left">
                 <h4 className="font-bold text-[#132442] mb-5 font-sans text-[10px] uppercase tracking-widest">Legal</h4>
                 <ul className="space-y-3 pl-0 text-[11px] text-slate-500">
                    <li><Link to="/terms" className="hover:text-brand-green transition-colors">Terms of Service</Link></li>
                    <li><Link to="/privacy" className="hover:text-brand-green transition-colors">Privacy Policy</Link></li>
                 </ul>
              </div>
           </div>
           
           <div className="max-w-7xl mx-auto border-t border-slate-100 pt-8 text-slate-400 text-[9px] flex justify-between items-center text-left flex-col md:flex-row gap-4">
             <p>© 2024 TaxSafar Fintech. All rights reserved.</p>
             <div className="flex gap-4">
                <svg className="w-3 h-3 cursor-pointer hover:text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
             </div>
           </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
