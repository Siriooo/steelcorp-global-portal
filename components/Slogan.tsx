
import React from 'react';
import { CompanyInfo } from '../types';

interface SloganProps {
  lang: 'CN' | 'EN';
  companyInfo: CompanyInfo;
}

const Slogan: React.FC<SloganProps> = ({ lang, companyInfo }) => {
  const text = lang === 'CN' ? companyInfo.sloganText : companyInfo.sloganTextEN;

  // Simple parser: Text wrapped in **text** will be highlighted blue and bold
  // Example: "Build with **Passion** and **Strength**"
  const renderRichText = (inputText: string) => {
    const parts = inputText.split('**');
    return parts.map((part, index) => {
      // Even indices are normal text, odd indices are highlighted
      if (index % 2 === 1) {
        return <span key={index} className="text-blue-500 not-italic font-sans font-bold">{part}</span>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="bg-slate-900 py-16 text-center border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-2xl md:text-4xl font-serif italic text-white leading-relaxed">
          "{renderRichText(text)}"
        </h2>
        <div className="w-24 h-1 bg-blue-600 mx-auto mt-8"></div>
      </div>
    </div>
  );
};

export default Slogan;
