
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MarketCategoryData } from '../types';
import { translations } from '../translations';

interface MarketSectionProps {
  coldData: MarketCategoryData;
  scrapData: MarketCategoryData;
  hotData: MarketCategoryData;
  lang: 'CN' | 'EN';
}

const MarketSection: React.FC<MarketSectionProps> = ({ coldData, scrapData, hotData, lang }) => {
  const t = translations[lang].market;

  // Renderer for a single market card
  const renderMarketCard = (dataObj: MarketCategoryData, color: string) => {
    // Default fallback if no items
    const hasData = dataObj && dataObj.items && dataObj.items.length > 0;
    
    return (
      <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden flex flex-col h-[400px]">
        {/* Header */}
        <div className="p-6 border-b border-slate-50 bg-slate-50/50">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-lg font-bold text-slate-800">{dataObj.title || 'Loading...'}</h4>
            <span className="text-xs font-mono bg-white border border-slate-200 px-2 py-1 rounded text-slate-500">
              {dataObj.date}
            </span>
          </div>
        </div>

        {/* Chart Area */}
        <div className="flex-1 p-4 w-full">
           {hasData ? (
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataObj.items} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 12}} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 12}} 
                    domain={['auto', 'auto']} 
                  />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    itemStyle={{color: color, fontWeight: 'bold'}}
                  />
                  <Bar 
                    dataKey="value" 
                    fill={color} 
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                    animationDuration={1500}
                  />
                </BarChart>
             </ResponsiveContainer>
           ) : (
             <div className="h-full flex items-center justify-center text-slate-400 text-sm">
               暂无数据 (No Data)
             </div>
           )}
        </div>
      </div>
    );
  };

  return (
    <section id="market-section" className="py-24 bg-white relative">
       {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-50 z-0 skew-y-1 transform origin-top-left opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">{t.tag}</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">{t.title}</h3>
          <p className="max-w-2xl mx-auto text-slate-600 mt-4">{t.desc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cold Rolled Chart */}
          {renderMarketCard(coldData, '#2563eb')}
          
          {/* Scrap Chart */}
          {renderMarketCard(scrapData, '#10b981')}

          {/* Hot Rolled Chart */}
          {renderMarketCard(hotData, '#f59e0b')}
        </div>

        <div className="mt-12 text-center">
            <button className="px-8 py-3 bg-slate-900 text-white font-medium rounded-full hover:bg-slate-800 transition-shadow shadow-lg shadow-slate-900/20">
              {t.report}
            </button>
        </div>
      </div>
    </section>
  );
};

export default MarketSection;
