
import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { ProductItem } from '../types';
import { translations } from '../translations';

interface ProductCarouselProps {
  products: ProductItem[];
  lang: 'CN' | 'EN';
  onViewProduct: (product: ProductItem) => void;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products, lang, onViewProduct }) => {
  const t = translations[lang].products;

  const handleProductClick = (product: ProductItem) => {
    if (product.pdfUrl) {
       // Open PDF in new tab
      const win = window.open();
      if (win) {
        win.document.write('<iframe src="' + product.pdfUrl + '" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>');
      }
    } else {
      // Navigate to detail page
      onViewProduct(product);
    }
  };

  return (
    <section id="products-section" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">{t.tag}</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">{t.title}</h3>
        </div>
      </div>

      <div className="relative w-full">
        {/* Custom Scrollbar Styles */}
        <style>{`
          .custom-scrollbar::-webkit-scrollbar {
            height: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #e2e8f0;
            border-radius: 4px;
            margin: 0 20px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #94a3b8;
            border-radius: 4px;
            cursor: pointer;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #64748b;
          }
        `}</style>
        
        <div 
          className="flex overflow-x-auto space-x-6 pb-12 px-4 sm:px-6 lg:px-8 custom-scrollbar scroll-smooth"
        >
          {products.map((product) => (
            <div 
              key={product.id} 
              onClick={() => handleProductClick(product)}
              className="min-w-[300px] md:min-w-[400px] bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden border border-slate-100 cursor-pointer relative"
            >
               {product.pdfUrl && (
                  <div className="absolute top-4 right-4 z-20 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded shadow-lg flex items-center">
                    <FileText size={12} className="mr-1" /> PDF
                  </div>
                )}

              <div className="h-48 md:h-64 overflow-hidden relative pointer-events-none">
                 <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors z-10" />
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
              <div className="p-6 md:p-8">
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                  {product.name}
                </h4>
                <p className="text-slate-500 mb-6 text-sm leading-relaxed line-clamp-2">
                  {product.description}
                </p>
                <div className="text-sm font-semibold text-blue-600 uppercase tracking-wider flex items-center group-hover:underline">
                  {product.pdfUrl ? 'View PDF' : t.details} <ArrowRight size={14} className="ml-1" />
                </div>
              </div>
            </div>
          ))}
          {/* Spacer for right padding */}
          <div className="min-w-[20px]"></div>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
