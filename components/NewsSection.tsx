
import React, { useState } from 'react';
import { ArrowRight, Calendar, ChevronRight, FileText } from 'lucide-react';
import { NewsItem } from '../types';
import { translations } from '../translations';

interface NewsSectionProps {
  news: NewsItem[];
  lang: 'CN' | 'EN';
  onViewNews: (id: string) => void;
}

const NewsSection: React.FC<NewsSectionProps> = ({ news, lang, onViewNews }) => {
  const [activeTab, setActiveTab] = useState<'集团要闻' | '公司资讯'>('集团要闻');
  const t = translations[lang].news;

  const filteredNews = news.filter(item => item.category === activeTab);

  const getTabLabel = (tab: string) => {
    return tab === '集团要闻' ? t.groupNews : t.companyNews;
  };

  const handleNewsClick = (item: NewsItem) => {
    if (item.pdfUrl) {
      // Open PDF in new tab
      const win = window.open();
      if (win) {
        win.document.write('<iframe src="' + item.pdfUrl + '" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>');
      }
    } else {
      // Navigate to detail page
      onViewNews(item.id);
    }
  };

  return (
    <section id="news-section" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">{t.tag}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">{t.title}</h3>
          </div>
          
          {/* Tabs */}
          <div className="flex space-x-6 mt-6 md:mt-0 border-b border-slate-200">
            {['集团要闻', '公司资讯'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-4 text-lg font-medium transition-colors relative ${
                  activeTab === tab 
                    ? 'text-blue-700 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-700' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {getTabLabel(tab)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Featured/Latest Item - Large */}
          {filteredNews.length > 0 && (
            <div className="group cursor-pointer" onClick={() => handleNewsClick(filteredNews[0])}>
              <div className="overflow-hidden rounded-xl mb-6 relative">
                <img 
                  src={filteredNews[0].imageUrl || `https://picsum.photos/seed/${filteredNews[0].id}/800/500`} 
                  alt="News" 
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                {filteredNews[0].pdfUrl && (
                  <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded shadow-lg flex items-center">
                    <FileText size={12} className="mr-1" /> PDF
                  </div>
                )}
              </div>
              <div className="flex items-center text-slate-500 text-sm mb-3">
                <Calendar size={14} className="mr-2" />
                {filteredNews[0].date}
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                {filteredNews[0].title}
              </h4>
              <p className="text-slate-600 leading-relaxed mb-4">
                {filteredNews[0].summary}
              </p>
              <span className="inline-flex items-center text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
                {t.readFull} <ArrowRight size={16} className="ml-2" />
              </span>
            </div>
          )}

          {/* List of other items */}
          <div className="flex flex-col space-y-0 divide-y divide-slate-100">
            {filteredNews.slice(1, 5).map((item) => (
              <div key={item.id} className="py-6 group cursor-pointer hover:bg-slate-50 px-4 transition-colors rounded-lg" onClick={() => handleNewsClick(item)}>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="text-xs font-semibold text-blue-500">{getTabLabel(item.category)}</div>
                      {item.pdfUrl && <div className="text-[10px] font-bold text-red-500 border border-red-200 px-1 rounded">PDF</div>}
                    </div>
                    <h5 className="text-lg font-semibold text-slate-800 group-hover:text-blue-700 mb-2">
                      {item.title}
                    </h5>
                    <p className="text-sm text-slate-500 line-clamp-2">{item.summary}</p>
                  </div>
                  <span className="text-slate-400 text-xs whitespace-nowrap ml-4 mt-1">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
