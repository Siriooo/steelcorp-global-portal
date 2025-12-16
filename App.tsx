import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import NewsDetail from './pages/NewsDetail';
import ProductDetail from './pages/ProductDetail';
import LegalPage from './pages/LegalPage';
import { 
  fetchContent, saveNews, saveProducts, saveCompanyInfo, saveMarketData, fetchLiveMarketData 
} from './services/contentService';
import { 
  AppState, INITIAL_COMPANY_INFO, INITIAL_MARKET_CATEGORY, MarketCategoryData, 
  INITIAL_NEWS, INITIAL_PRODUCTS 
} from './types';

const App: React.FC = () => {
  // Router State
  const [currentPage, setCurrentPage] = useState('home');
  const [currentParams, setCurrentParams] = useState<any>(null);
  
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [lang, setLang] = useState<'CN' | 'EN'>('CN');

  // Scroll Restoration
  const scrollPositions = useRef<Map<string, number>>(new Map());
  const getPageKey = (page: string, params: any) => `${page}${params ? ':' + params : ''}`;

  // Global Data State
  const [appState, setAppState] = useState<AppState>({
    news: [],
    products: [],
    companyInfo: INITIAL_COMPANY_INFO,
    marketCold: INITIAL_MARKET_CATEGORY,
    marketScrap: INITIAL_MARKET_CATEGORY,
    marketHot: INITIAL_MARKET_CATEGORY
  });

  // Handle Browser Back
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.page) {
        setCurrentPage(event.state.page);
        setCurrentParams(event.state.params);
      } else {
        setCurrentPage('home');
        setCurrentParams(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Restore Scroll
  useLayoutEffect(() => {
    const key = getPageKey(currentPage, currentParams);
    const savedPosition = scrollPositions.current.get(key);
    if (savedPosition !== undefined && savedPosition > 0) {
      window.scrollTo(0, savedPosition);
    } else {
      window.scrollTo(0, 0);
    }
  }, [currentPage, currentParams]);

  // --- 核心：初始化加载数据 (Server First) ---
  useEffect(() => {
    const initData = async () => {
      // 1. 并行从服务器拉取所有配置 (设置, 新闻, 产品)
      const [serverNews, serverProducts, serverCompanyInfo] = await Promise.all([
        fetchContent('news'),
        fetchContent('products'),
        fetchContent('company_info')
      ]);

      // 2. 从 Python 爬虫接口拉取实时行情
      const liveMarketData = await fetchLiveMarketData();

      // 3. 合并数据更新状态
      setAppState(prev => ({
        ...prev,
        // 如果服务器有数据则使用，否则使用默认的 INITIAL 数据
        news: serverNews || INITIAL_NEWS,
        products: serverProducts || INITIAL_PRODUCTS,
        companyInfo: serverCompanyInfo ? { ...INITIAL_COMPANY_INFO, ...serverCompanyInfo } : INITIAL_COMPANY_INFO,
        
        // 市场行情数据
        marketCold: liveMarketData?.cold || prev.marketCold,
        marketHot: liveMarketData?.hot || prev.marketHot,
        marketScrap: liveMarketData?.scrap || prev.marketScrap
      }));
    };

    initData();
  }, []);

  // Handlers (Updates State + Saves to Server)
  const updateNews = (newNews: any[]) => {
    setAppState(prev => ({ ...prev, news: newNews }));
    saveNews(newNews);
  };

  const updateProducts = (newProducts: any[]) => {
    setAppState(prev => ({ ...prev, products: newProducts }));
    saveProducts(newProducts);
  };

  const updateCompanyInfo = (newInfo: any) => {
    setAppState(prev => ({ ...prev, companyInfo: newInfo }));
    saveCompanyInfo(newInfo);
  };

  const updateMarketData = (type: 'cold' | 'scrap' | 'hot', data: MarketCategoryData) => {
    if (type === 'cold') setAppState(prev => ({ ...prev, marketCold: data }));
    if (type === 'scrap') setAppState(prev => ({ ...prev, marketScrap: data }));
    if (type === 'hot') setAppState(prev => ({ ...prev, marketHot: data }));
    saveMarketData(type, data);
  };

  const handleNavigate = (page: string, params?: any) => {
    const currentKey = getPageKey(currentPage, currentParams);
    scrollPositions.current.set(currentKey, window.scrollY);

    if (currentPage !== page || currentParams !== params) {
       const url = params ? `?page=${page}&id=${params}` : `?page=${page}`;
       window.history.pushState({ page, params }, '', url);
    }
    
    setCurrentPage(page);
    setCurrentParams(params || null);
  };

  const handleAdminLogin = () => {
    window.history.replaceState({ page: 'admin-dashboard' }, '', '?page=admin-dashboard');
    setIsAdminAuthenticated(true);
    setCurrentPage('admin-dashboard');
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    handleNavigate('home');
  };

  // Rendering
  if (currentPage === 'admin') {
    return <AdminLogin onLogin={handleAdminLogin} onBack={() => handleNavigate('home')} />;
  }

  if (currentPage === 'admin-dashboard') {
    if (!isAdminAuthenticated) {
      setCurrentPage('admin');
      return null;
    }
    return (
      <AdminDashboard 
        state={appState} 
        onUpdateNews={updateNews}
        onUpdateProducts={updateProducts}
        onUpdateCompanyInfo={updateCompanyInfo}
        onUpdateMarketData={updateMarketData}
        onLogout={handleLogout}
      />
    );
  }

  if (currentPage === 'news-detail') {
    const newsItem = appState.news.find(n => n.id === currentParams);
    if (newsItem) return <NewsDetail newsItem={newsItem} companyInfo={appState.companyInfo} onNavigate={handleNavigate} lang={lang} setLang={setLang} />;
    handleNavigate('home');
  }

  if (currentPage === 'product-detail') {
    const productItem = appState.products.find(p => p.id === currentParams);
    if (productItem) return <ProductDetail product={productItem} companyInfo={appState.companyInfo} onNavigate={handleNavigate} lang={lang} setLang={setLang} />;
    handleNavigate('home');
  }

  if (currentPage === 'legal') {
    return <LegalPage type={currentParams} companyInfo={appState.companyInfo} onNavigate={handleNavigate} lang={lang} setLang={setLang} />;
  }

  return <Home state={appState} onNavigate={handleNavigate} lang={lang} setLang={setLang} />;
};

export default App;