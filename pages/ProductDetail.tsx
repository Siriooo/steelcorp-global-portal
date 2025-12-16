
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ProductItem, CompanyInfo } from '../types';
import { ArrowLeft } from 'lucide-react';

interface ProductDetailProps {
  product: ProductItem;
  companyInfo: CompanyInfo;
  onNavigate: (page: string) => void;
  lang: 'CN' | 'EN';
  setLang: (lang: 'CN' | 'EN') => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, companyInfo, onNavigate, lang, setLang }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans relative">
      <Navbar 
        onNavigate={onNavigate} 
        currentPage="product-detail" 
        companyInfo={companyInfo} 
        lang={lang}
        setLang={setLang}
      />
      
      {/* Header Background Layer - Absolute positioning to be behind content but provide contrast for navbar */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-slate-900 z-0" />

      {/* Main Content Wrapper - Added top padding to clear navbar and sit on blue background */}
      <div className="flex-grow z-10 relative pt-32 px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-5xl mx-auto">
          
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                 {/* Left: Image */}
                 <div className="rounded-xl overflow-hidden shadow-lg border border-slate-100 h-fit">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-auto object-cover"
                    />
                 </div>

                 {/* Right: Title and Short Desc */}
                 <div className="flex flex-col justify-center">
                    <span className="text-blue-600 font-bold tracking-widest uppercase mb-2 text-sm">
                      {lang === 'CN' ? '产品详情' : 'Product Details'}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
                      {product.name}
                    </h1>
                    <p className="text-xl text-slate-500 leading-relaxed font-light">
                      {product.description}
                    </p>
                 </div>
              </div>

              {/* Detailed Content Section */}
              <div className="border-t border-slate-100 pt-10">
                <h3 className="text-xl font-bold text-slate-900 mb-6">
                   {lang === 'CN' ? '详细介绍' : 'Specification & Details'}
                </h3>
                <div className="prose prose-lg prose-slate max-w-none">
                  <div className="whitespace-pre-wrap leading-loose text-slate-700">
                    {product.detail || (lang === 'CN' ? '暂无详细描述。' : 'No detailed description available.')}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <Footer lang={lang} companyInfo={companyInfo} onNavigate={onNavigate} />
    </div>
  );
};

export default ProductDetail;
