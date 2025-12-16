
import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, User, ExternalLink } from 'lucide-react';
import { CompanyInfo } from '../types';
import { translations } from '../translations';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  companyInfo: CompanyInfo;
  lang: 'CN' | 'EN';
  setLang: (lang: 'CN' | 'EN') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, companyInfo, lang, setLang }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.home, target: 'home', action: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); onNavigate('home'); } },
    { name: t.news, target: 'news', action: () => document.getElementById('news-section')?.scrollIntoView({ behavior: 'smooth' }) },
    { name: t.products, target: 'products', action: () => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' }) },
    { name: t.market, target: 'market', action: () => document.getElementById('market-section')?.scrollIntoView({ behavior: 'smooth' }) },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4 text-white gradient-overlay'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            {companyInfo.useLogoImage && companyInfo.logoUrl ? (
              <img 
                src={companyInfo.logoUrl} 
                alt="Company Logo" 
                className="w-15 h-5 object-contain mr-3 rounded-sm bg-white/10"
              />
            ) : (
              <div className={`w-10 h-10 rounded-sm flex items-center justify-center mr-3 font-bold text-xl ${isScrolled ? 'bg-blue-900 text-white' : 'bg-white text-blue-900'}`}>
                {companyInfo.logoText.charAt(0)}
              </div>
            )}
            
            <div className="flex flex-col">
              <span className={`font-bold text-xl tracking-tight leading-none ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
                {companyInfo.name}
              </span>
              <span className={`text-[10px] uppercase tracking-widest ${isScrolled ? 'text-slate-500' : 'text-slate-200'}`}>
                {companyInfo.englishName}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={link.action}
                className={`text-sm font-medium uppercase tracking-wide hover:text-blue-500 transition-colors ${isScrolled ? 'text-slate-700' : 'text-white'}`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Right Utilities */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-3 text-xs">
              <a href="http://192.168.10.4:8086" target="_blank" rel="noopener noreferrer" className={`flex items-center hover:underline ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>
                {t.oa} <ExternalLink size={10} className="ml-1"/>
              </a>
              <span className="opacity-30">|</span>
              <a href="http://192.168.10.5:8060" target="_blank" rel="noopener noreferrer" className={`flex items-center hover:underline ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>
                {t.mes} <ExternalLink size={10} className="ml-1"/>
              </a>
            </div>

            <button 
              onClick={() => setLang(lang === 'CN' ? 'EN' : 'CN')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-full border text-xs font-semibold transition-all ${isScrolled ? 'border-slate-300 text-slate-700 hover:bg-slate-50' : 'border-white/30 text-white hover:bg-white/10'}`}
            >
              <Globe size={12} />
              <span>{lang}</span>
            </button>

            <button 
              onClick={() => onNavigate('admin')}
              className={`p-2 rounded-full transition-colors ${isScrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
              title={t.admin}
            >
              <User size={18} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full py-4 px-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => { link.action(); setIsMobileMenuOpen(false); }}
              className="text-left text-slate-800 font-medium py-2 border-b border-slate-100"
            >
              {link.name}
            </button>
          ))}
          <button onClick={() => { onNavigate('admin'); setIsMobileMenuOpen(false); }} className="text-left text-blue-600 font-medium py-2">
            {t.admin}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
