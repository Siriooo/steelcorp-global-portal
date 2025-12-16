
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { NewsItem, CompanyInfo } from '../types';
import { Calendar, ArrowLeft } from 'lucide-react';

interface NewsDetailProps {
  newsItem: NewsItem;
  companyInfo: CompanyInfo;
  onNavigate: (page: string) => void;
  lang: 'CN' | 'EN';
  setLang: (lang: 'CN' | 'EN') => void;
}

const NewsDetail: React.FC<NewsDetailProps> = ({ newsItem, companyInfo, onNavigate, lang, setLang }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans relative">
      <Navbar 
        onNavigate={onNavigate} 
        currentPage="news-detail" 
        companyInfo={companyInfo} 
        lang={lang}
        setLang={setLang}
      />
      
      {/* Header Background Layer - Absolute to act as backdrop for Navbar and top of card */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-slate-900 z-0" />

      {/* Main Content Wrapper - Relative to sit on top of background */}
      <div className="flex-grow z-10 relative pt-32 px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-4xl mx-auto">
          
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden min-h-[60vh]">
            <div className="p-8 md:p-12">
              <button 
                onClick={() => onNavigate('home')} 
                className="group flex items-center text-slate-500 hover:text-blue-600 mb-8 transition-colors text-sm font-medium"
              >
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-2 group-hover:bg-blue-50 transition-colors">
                   <ArrowLeft size={16} />
                </div>
                {lang === 'CN' ? '返回首页' : 'Back to Home'}
              </button>

              <div className="mb-10 pb-10 border-b border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full tracking-wide">
                    {newsItem.category}
                  </span>
                  <span className="text-slate-400 text-sm flex items-center">
                    <Calendar size={14} className="mr-2" /> {newsItem.date}
                  </span>
                </div>
                
                <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
                  {newsItem.title}
                </h1>
              </div>

              {newsItem.imageUrl && (
                <div className="mb-10 rounded-xl overflow-hidden shadow-lg border border-slate-100">
                  <img 
                    src={newsItem.imageUrl} 
                    alt={newsItem.title} 
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              <div className="prose prose-lg prose-slate max-w-none">
                {/* Simulating content paragraphs */}
                <div className="whitespace-pre-wrap leading-loose text-slate-700">
                  {newsItem.summary}
                </div>
                
                <p className="mt-12 text-slate-400 text-sm italic border-t border-slate-100 pt-6">
                  {lang === 'CN' ? '本文由 SteelCorp 集团新闻中心发布。' : 'Published by SteelCorp Group News Center.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer lang={lang} companyInfo={companyInfo} onNavigate={onNavigate} />
    </div>
  );
};

export default NewsDetail;
