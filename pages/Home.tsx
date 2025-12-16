
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Slogan from '../components/Slogan';
import NewsSection from '../components/NewsSection';
import ProductCarousel from '../components/ProductCarousel';
import MarketSection from '../components/MarketSection';
import Footer from '../components/Footer';
import { AppState } from '../types';

interface HomeProps {
  state: AppState;
  onNavigate: (page: string, id?: string) => void;
  lang: 'CN' | 'EN';
  setLang: (lang: 'CN' | 'EN') => void;
}

const Home: React.FC<HomeProps> = ({ state, onNavigate, lang, setLang }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onNavigate={(page) => onNavigate(page)} 
        currentPage="home" 
        companyInfo={state.companyInfo} 
        lang={lang}
        setLang={setLang}
      />
      <Hero companyInfo={state.companyInfo} lang={lang} />
      <Slogan lang={lang} companyInfo={state.companyInfo} />
      <NewsSection 
        news={state.news} 
        lang={lang} 
        onViewNews={(id) => onNavigate('news-detail', id)}
      />
      <ProductCarousel 
        products={state.products} 
        lang={lang} 
        onViewProduct={(product) => onNavigate('product-detail', product.id)}
      />
      <MarketSection 
        coldData={state.marketCold}
        scrapData={state.marketScrap}
        hotData={state.marketHot}
        lang={lang} 
      />
      <Footer lang={lang} companyInfo={state.companyInfo} onNavigate={onNavigate} />
    </div>
  );
};

export default Home;
