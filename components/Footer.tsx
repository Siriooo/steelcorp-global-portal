
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { translations } from '../translations';
import { CompanyInfo } from '../types';

interface FooterProps {
  lang: 'CN' | 'EN';
  companyInfo: CompanyInfo;
  onNavigate: (page: string, params?: any) => void;
}

const Footer: React.FC<FooterProps> = ({ lang, companyInfo, onNavigate }) => {
  const t = translations[lang].footer;

  // Determine content based on language
  const address = lang === 'CN' ? companyInfo.footerAddress : companyInfo.footerAddressEN;
  const partnerList = (lang === 'CN' ? companyInfo.footerPartners : companyInfo.footerPartnersEN)
    .split('\n')
    .filter(line => line.trim() !== '');
  const linkList = (lang === 'CN' ? companyInfo.footerLinks : companyInfo.footerLinksEN)
    .split('\n')
    .filter(line => line.trim() !== '');

  const handleLegalClick = (e: React.MouseEvent, type: string) => {
    e.preventDefault();
    onNavigate('legal', type);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-white text-xl font-bold mb-6">{lang === 'CN' ? companyInfo.name : companyInfo.englishName}</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-blue-500 mt-1" />
                <span className="whitespace-pre-line">{address}</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-blue-500" />
                <span>{companyInfo.footerPhone}</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-blue-500" />
                <span>{companyInfo.footerEmail}</span>
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold mb-4">{t.partners}</h5>
            <ul className="space-y-2 text-sm">
              {partnerList.map((partner, index) => (
                <li key={index}><a href="#" className="hover:text-white transition-colors">{partner}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold mb-4">{t.links}</h5>
             <ul className="space-y-2 text-sm">
               {linkList.map((link, index) => (
                <li key={index}><a href="#" className="hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {companyInfo.englishName} {t.rights}</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <button onClick={(e) => handleLegalClick(e, 'privacy')} className="hover:text-slate-300 transition-colors">{t.privacy}</button>
            <button onClick={(e) => handleLegalClick(e, 'terms')} className="hover:text-slate-300 transition-colors">{t.terms}</button>
            <button onClick={(e) => handleLegalClick(e, 'sitemap')} className="hover:text-slate-300 transition-colors">{t.sitemap}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
