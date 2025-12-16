import React, { useState, useEffect } from 'react';
import { LogOut, Plus, Trash2, Newspaper, Package, Settings, Save, Upload, Video, FileText, Image as ImageIcon, LineChart, CheckCircle, AlertCircle } from 'lucide-react';
import { AppState, NewsItem, ProductItem, CompanyInfo, MarketCategoryData, MarketDataPoint } from '../types';

interface AdminDashboardProps {
  state: AppState;
  onUpdateNews: (news: NewsItem[]) => void;
  onUpdateProducts: (products: ProductItem[]) => void;
  onUpdateCompanyInfo: (info: CompanyInfo) => void;
  onUpdateMarketData: (type: 'cold' | 'scrap' | 'hot', data: MarketCategoryData) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ state, onUpdateNews, onUpdateProducts, onUpdateCompanyInfo, onUpdateMarketData, onLogout }) => {
  const [activeSection, setActiveSection] = useState<'news' | 'products' | 'market' | 'settings'>('news');
  const [settingsTab, setSettingsTab] = useState<'general' | 'hero' | 'footer'>('general');

  // News Item State
  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newNewsSummary, setNewNewsSummary] = useState('');
  const [newNewsCat, setNewNewsCat] = useState<'集团要闻' | '公司资讯'>('集团要闻');
  const [newNewsImage, setNewNewsImage] = useState<string>('');
  const [newNewsPdf, setNewNewsPdf] = useState<string>('');

  // Product Item State
  const [newProdName, setNewProdName] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdDetail, setNewProdDetail] = useState(''); 
  const [newProdImage, setNewProdImage] = useState<string>('');
  const [newProdPdf, setNewProdPdf] = useState<string>(''); 

  // Market Upload State
  const [uploadStatus, setUploadStatus] = useState<{[key: string]: {status: 'idle' | 'success' | 'error', msg: string}}>({
    cold: { status: 'idle', msg: '' },
    scrap: { status: 'idle', msg: '' },
    hot: { status: 'idle', msg: '' }
  });

  // Settings State (Local state to buffer changes)
  const [tempCompanyInfo, setTempCompanyInfo] = useState<CompanyInfo>(state.companyInfo);

  // Sync state when switching to settings or when prop changes
  useEffect(() => {
    setTempCompanyInfo(state.companyInfo);
  }, [state.companyInfo]);

  const handleFileRead = (file: File, callback: (result: string) => void) => {
    // 简单限制一下Base64图片大小，防止卡顿
    if (file.size > 2 * 1024 * 1024) {
      alert('图片文件过大，请上传小于 2MB 的文件。');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      callback(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleNewsImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileRead(file, setNewNewsImage);
  };

  const handleNewsPdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileRead(file, setNewNewsPdf);
  };

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileRead(file, setNewProdImage);
  };

  const handleProductPdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileRead(file, setNewProdPdf);
  };

  // --- LOGO UPLOAD HANDLER ---
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileRead(file, (result) => {
        setTempCompanyInfo({ 
          ...tempCompanyInfo, 
          logoUrl: result, 
          useLogoImage: true 
        });
      });
    }
  };

  // --- MARKET DATA PARSING LOGIC ---
  const handleMarketJsonUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'cold' | 'scrap' | 'hot') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonStr = event.target?.result as string;
        const data = JSON.parse(jsonStr);
        
        if (!data.data_rows || !Array.isArray(data.data_rows)) {
          throw new Error("Invalid JSON: 'data_rows' array missing.");
        }

        const rows = data.data_rows;
        if (rows.length < 4) {
          throw new Error("Data too short.");
        }

        const categoryTitle = data.category || (type === 'cold' ? '冷轧' : type === 'scrap' ? '废钢' : '热轧');
        const date = rows[1]; 
        const items: MarketDataPoint[] = [];

        for (let i = 2; i < rows.length; i += 2) {
          if (i + 1 < rows.length) {
            const name = rows[i];
            const value = parseFloat(rows[i + 1]);
            if (!isNaN(value)) {
              items.push({ name, value });
            }
          }
        }

        const newData: MarketCategoryData = {
          title: categoryTitle,
          date: date,
          items: items
        };

        onUpdateMarketData(type, newData);
        setUploadStatus(prev => ({ ...prev, [type]: { status: 'success', msg: `已更新: ${date} (${items.length} 条数据)` } }));

      } catch (err: any) {
        console.error(err);
        setUploadStatus(prev => ({ ...prev, [type]: { status: 'error', msg: '解析失败: ' + err.message } }));
      }
    };
    reader.readAsText(file);
  };

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNewsTitle || !newNewsSummary) return;
    const newItem: NewsItem = {
      id: Date.now().toString(),
      title: newNewsTitle,
      summary: newNewsSummary,
      category: newNewsCat,
      date: new Date().toISOString().split('T')[0],
      imageUrl: newNewsImage,
      pdfUrl: newNewsPdf
    };
    onUpdateNews([newItem, ...state.news]);
    setNewNewsTitle('');
    setNewNewsSummary('');
    setNewNewsImage('');
    setNewNewsPdf('');
  };

  const handleDeleteNews = (id: string) => {
    onUpdateNews(state.news.filter(n => n.id !== id));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdDesc) return;
    const newItem: ProductItem = {
      id: Date.now().toString(),
      name: newProdName,
      description: newProdDesc,
      detail: newProdDetail,
      image: newProdImage || `https://picsum.photos/seed/${Date.now()}/600/400`,
      pdfUrl: newProdPdf
    };
    onUpdateProducts([...state.products, newItem]);
    setNewProdName('');
    setNewProdDesc('');
    setNewProdDetail('');
    setNewProdImage('');
    setNewProdPdf('');
  };

  const handleDeleteProduct = (id: string) => {
    onUpdateProducts(state.products.filter(p => p.id !== id));
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCompanyInfo(tempCompanyInfo);
    alert('系统设置已保存');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-slate-800">
          <h2 className="font-bold text-xl">后台管理</h2>
          <p className="text-xs text-slate-400">内容管理系统</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveSection('news')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeSection === 'news' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
          >
            <Newspaper size={18} className="mr-3" /> 新闻中心
          </button>
          <button 
            onClick={() => setActiveSection('products')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeSection === 'products' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
          >
            <Package size={18} className="mr-3" /> 产品管理
          </button>
          <button 
            onClick={() => setActiveSection('market')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeSection === 'market' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
          >
            <LineChart size={18} className="mr-3" /> 行情数据
          </button>
          <button 
            onClick={() => setActiveSection('settings')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeSection === 'settings' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
          >
            <Settings size={18} className="mr-3" /> 系统设置
          </button>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={onLogout} className="flex items-center text-slate-400 hover:text-white transition-colors">
            <LogOut size={18} className="mr-2" /> 退出登录
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 ml-64 overflow-y-auto min-h-screen">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-slate-800 mb-8 capitalize">
            {activeSection === 'news' && '新闻管理'}
            {activeSection === 'products' && '产品管理'}
            {activeSection === 'market' && '行情数据上传'}
            {activeSection === 'settings' && '系统设置'}
          </h1>

          {/* ... [News, Product, Market sections remain unchanged] ... */}
          {activeSection === 'news' && (
            <>
              {/* Add News Form */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <h3 className="text-lg font-bold mb-4 flex items-center"><Plus size={18} className="mr-2"/> 发布新闻</h3>
                <form onSubmit={handleAddNews} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="新闻标题" 
                      className="border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                      value={newNewsTitle}
                      onChange={e => setNewNewsTitle(e.target.value)}
                    />
                    <select 
                      className="border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                      value={newNewsCat}
                      onChange={e => setNewNewsCat(e.target.value as any)}
                    >
                      <option value="集团要闻">集团要闻</option>
                      <option value="公司资讯">公司资讯</option>
                    </select>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">新闻配图 (选填)</label>
                     <div className="flex items-center gap-4">
                        <label className="flex items-center px-3 py-2 border border-slate-300 rounded cursor-pointer hover:bg-slate-50 text-sm">
                          <ImageIcon size={16} className="mr-2 text-slate-500" />
                          选择图片
                          <input type="file" className="hidden" accept="image/*" onChange={handleNewsImageUpload} />
                        </label>
                        {newNewsImage && <span className="text-xs text-green-600 flex items-center"><ImageIcon size={12} className="mr-1"/> 图片已就绪</span>}
                     </div>
                  </div>

                  <textarea 
                    placeholder="新闻摘要 / 正文内容" 
                    className="w-full border p-2 rounded h-24 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={newNewsSummary}
                    onChange={e => setNewNewsSummary(e.target.value)}
                  />

                  <div className="border-t border-slate-100 pt-4">
                     <label className="block text-sm font-medium text-slate-700 mb-1">附件 PDF (选填)</label>
                     <div className="flex items-center gap-4">
                        <label className="flex items-center px-3 py-2 border border-dashed border-blue-300 rounded cursor-pointer bg-blue-50 hover:bg-blue-100 text-sm text-blue-700">
                          <FileText size={16} className="mr-2" />
                          上传 PDF 文档
                          <input type="file" className="hidden" accept="application/pdf" onChange={handleNewsPdfUpload} />
                        </label>
                        {newNewsPdf && <span className="text-xs text-green-600 flex items-center"><FileText size={12} className="mr-1"/> PDF 已就绪</span>}
                     </div>
                  </div>

                  <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded hover:bg-blue-700 font-bold shadow-lg shadow-blue-600/20">发布新闻</button>
                </form>
              </div>

              {/* News List */}
              <div className="space-y-4">
                {state.news.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center border border-slate-100">
                    <div className="flex items-center gap-4">
                      {item.imageUrl && (
                        <img src={item.imageUrl} alt="News" className="w-12 h-12 object-cover rounded bg-slate-100" />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-blue-500 uppercase">{item.category}</span>
                          {item.pdfUrl && <span className="text-[10px] bg-red-100 text-red-600 px-1 rounded border border-red-200">PDF</span>}
                        </div>
                        <h4 className="font-bold text-slate-800">{item.title}</h4>
                        <p className="text-sm text-slate-500">{item.date}</p>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteNews(item.id)} className="text-red-400 hover:text-red-600 p-2">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSection === 'products' && (
            <>
              {/* Add Product Form */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <h3 className="text-lg font-bold mb-4 flex items-center"><Plus size={18} className="mr-2"/> 添加产品</h3>
                <form onSubmit={handleAddProduct} className="space-y-4">
                   <input 
                      type="text" 
                      placeholder="产品名称" 
                      className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                      value={newProdName}
                      onChange={e => setNewProdName(e.target.value)}
                    />
                  <textarea 
                    placeholder="产品简介 (卡片显示)" 
                    className="w-full border p-2 rounded h-20 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={newProdDesc}
                    onChange={e => setNewProdDesc(e.target.value)}
                  />

                  <textarea 
                    placeholder="详细信息 (选填 - 点击产品后展示的内容)" 
                    className="w-full border p-2 rounded h-32 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={newProdDetail}
                    onChange={e => setNewProdDetail(e.target.value)}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">产品图片 (选填)</label>
                      <div className="flex items-center gap-4">
                          <label className="flex items-center px-3 py-2 border border-slate-300 rounded cursor-pointer hover:bg-slate-50 text-sm">
                            <ImageIcon size={16} className="mr-2 text-slate-500" />
                            选择图片
                            <input type="file" className="hidden" accept="image/*" onChange={handleProductImageUpload} />
                          </label>
                          {newProdImage && (
                            <div className="flex items-center gap-2">
                              <img src={newProdImage} alt="Preview" className="h-10 w-10 object-cover rounded border border-slate-200" />
                              <span className="text-xs text-green-600">图片已就绪</span>
                            </div>
                          )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">产品手册 PDF (选填)</label>
                      <div className="flex items-center gap-4">
                          <label className="flex items-center px-3 py-2 border border-dashed border-blue-300 rounded cursor-pointer bg-blue-50 hover:bg-blue-100 text-sm text-blue-700">
                            <FileText size={16} className="mr-2" />
                            上传 PDF
                            <input type="file" className="hidden" accept="application/pdf" onChange={handleProductPdfUpload} />
                          </label>
                          {newProdPdf && <span className="text-xs text-green-600 flex items-center"><FileText size={12} className="mr-1"/> PDF 已就绪</span>}
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-bold shadow-lg shadow-blue-600/20">添加产品</button>
                </form>
              </div>

              {/* Product List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.products.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center border border-slate-100">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded object-cover mr-4" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-800">{item.name}</h4>
                        {item.pdfUrl && <span className="text-[10px] bg-red-100 text-red-600 px-1 rounded border border-red-200">PDF</span>}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1">{item.description}</p>
                    </div>
                    <button onClick={() => handleDeleteProduct(item.id)} className="text-red-400 hover:text-red-600 p-2">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSection === 'market' && (
             <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold mb-6 flex items-center">
                  <Database size={20} className="mr-2 text-blue-600"/> 临时 JSON 文件上传
                </h3>
                <p className="text-slate-500 mb-6 text-sm bg-blue-50 p-3 rounded border border-blue-100">
                  请上传包含 <code>data_rows</code> 的 JSON 文件。系统将解析 "价格指数", 日期, 和 地区/价格 对。
                  <br/>
                  <span className="text-xs opacity-70">支持格式: <code>{'{ "category": "热轧", "data_rows": [ "价格指数", "2025-12-10", "西南", "3000", ... ] }'}</code></span>
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Cold Rolled Upload */}
                  <div className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                     <h4 className="font-bold text-slate-800 mb-2">上传 冷轧 (Cold)</h4>
                     <label className="block w-full cursor-pointer bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-100 transition-colors">
                        <Upload size={24} className="mx-auto text-slate-400 mb-2" />
                        <span className="text-xs text-slate-500">点击选择 JSON 文件</span>
                        <input type="file" className="hidden" accept=".json" onChange={(e) => handleMarketJsonUpload(e, 'cold')} />
                     </label>
                     {uploadStatus.cold.status === 'success' && (
                       <div className="mt-3 text-xs text-green-600 flex items-center"><CheckCircle size={12} className="mr-1"/> {uploadStatus.cold.msg}</div>
                     )}
                     {uploadStatus.cold.status === 'error' && (
                       <div className="mt-3 text-xs text-red-600 flex items-center"><AlertCircle size={12} className="mr-1"/> {uploadStatus.cold.msg}</div>
                     )}
                  </div>

                  {/* Scrap Upload */}
                  <div className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                     <h4 className="font-bold text-slate-800 mb-2">上传 废钢 (Scrap)</h4>
                     <label className="block w-full cursor-pointer bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-100 transition-colors">
                        <Upload size={24} className="mx-auto text-slate-400 mb-2" />
                        <span className="text-xs text-slate-500">点击选择 JSON 文件</span>
                        <input type="file" className="hidden" accept=".json" onChange={(e) => handleMarketJsonUpload(e, 'scrap')} />
                     </label>
                     {uploadStatus.scrap.status === 'success' && (
                       <div className="mt-3 text-xs text-green-600 flex items-center"><CheckCircle size={12} className="mr-1"/> {uploadStatus.scrap.msg}</div>
                     )}
                     {uploadStatus.scrap.status === 'error' && (
                       <div className="mt-3 text-xs text-red-600 flex items-center"><AlertCircle size={12} className="mr-1"/> {uploadStatus.scrap.msg}</div>
                     )}
                  </div>

                  {/* Hot Rolled Upload */}
                  <div className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                     <h4 className="font-bold text-slate-800 mb-2">上传 热轧 (Hot)</h4>
                     <label className="block w-full cursor-pointer bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-100 transition-colors">
                        <Upload size={24} className="mx-auto text-slate-400 mb-2" />
                        <span className="text-xs text-slate-500">点击选择 JSON 文件</span>
                        <input type="file" className="hidden" accept=".json" onChange={(e) => handleMarketJsonUpload(e, 'hot')} />
                     </label>
                     {uploadStatus.hot.status === 'success' && (
                       <div className="mt-3 text-xs text-green-600 flex items-center"><CheckCircle size={12} className="mr-1"/> {uploadStatus.hot.msg}</div>
                     )}
                     {uploadStatus.hot.status === 'error' && (
                       <div className="mt-3 text-xs text-red-600 flex items-center"><AlertCircle size={12} className="mr-1"/> {uploadStatus.hot.msg}</div>
                     )}
                  </div>
                </div>
             </div>
          )}

          {activeSection === 'settings' && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold mb-6 flex items-center">公司信息设置</h3>
              
              {/* Settings Tabs */}
              <div className="flex border-b border-slate-200 mb-6">
                <button 
                  onClick={() => setSettingsTab('general')}
                  className={`px-4 py-2 text-sm font-medium ${settingsTab === 'general' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  基本信息
                </button>
                <button 
                  onClick={() => setSettingsTab('hero')}
                  className={`px-4 py-2 text-sm font-medium ${settingsTab === 'hero' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  视频与宣传语
                </button>
                <button 
                  onClick={() => setSettingsTab('footer')}
                  className={`px-4 py-2 text-sm font-medium ${settingsTab === 'footer' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  底部栏信息
                </button>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-6">
                
                {/* GENERAL SETTINGS */}
                {settingsTab === 'general' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">公司名称 (中文)</label>
                      <input 
                        type="text"
                        value={tempCompanyInfo.name}
                        onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, name: e.target.value})}
                        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">公司名称 (英文 - 用于Logo下方)</label>
                      <input 
                        type="text"
                        value={tempCompanyInfo.englishName}
                        onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, englishName: e.target.value})}
                        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    
                    {/* LOGO UPLOAD SECTION */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">公司 Logo (图片)</label>
                      <div className="flex items-center gap-4">
                          <label className="flex items-center px-4 py-2 border border-slate-300 rounded-lg cursor-pointer bg-white hover:bg-slate-50 transition-colors">
                             <Upload size={18} className="mr-2 text-slate-600" />
                             <span className="text-slate-700">点击上传 Logo</span>
                             <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                          </label>
                          {tempCompanyInfo.useLogoImage && tempCompanyInfo.logoUrl ? (
                            <div className="flex items-center gap-2">
                               <div className="h-10 w-10 border border-slate-200 rounded bg-slate-50 flex items-center justify-center overflow-hidden">
                                  <img src={tempCompanyInfo.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                               </div>
                               <button 
                                 type="button"
                                 onClick={() => setTempCompanyInfo({...tempCompanyInfo, useLogoImage: false, logoUrl: ''})}
                                 className="text-xs text-red-500 hover:text-red-700 underline"
                               >
                                 移除
                               </button>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-400">当前使用文字 Logo</span>
                          )}
                      </div>
                    </div>
                  </div>
                )}

                {/* HERO & SLOGAN SETTINGS */}
                {settingsTab === 'hero' && (
                  <div className="space-y-6">
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <h4 className="font-bold text-slate-800 mb-4 flex items-center"><Video size={16} className="mr-2"/> 视频表面文字</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">主标题 (中文)</label>
                            <input 
                              type="text" value={tempCompanyInfo.heroTitle}
                              onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, heroTitle: e.target.value})}
                              className="w-full border p-2 rounded"
                            />
                         </div>
                         <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">主标题 (英文)</label>
                            <input 
                              type="text" value={tempCompanyInfo.heroTitleEN}
                              onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, heroTitleEN: e.target.value})}
                              className="w-full border p-2 rounded"
                            />
                         </div>
                         <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">副标题 (中文)</label>
                            <input 
                              type="text" value={tempCompanyInfo.heroSubtitle}
                              onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, heroSubtitle: e.target.value})}
                              className="w-full border p-2 rounded"
                            />
                         </div>
                         <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">副标题 (英文)</label>
                            <input 
                              type="text" value={tempCompanyInfo.heroSubtitleEN}
                              onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, heroSubtitleEN: e.target.value})}
                              className="w-full border p-2 rounded"
                            />
                         </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <h4 className="font-bold text-slate-800 mb-4 flex items-center"><Type size={16} className="mr-2"/> 视频下方宣传语 (Slogan)</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 mb-1">宣传语 (中文) - 使用 **文字** 加粗变蓝</label>
                          <input 
                            type="text" value={tempCompanyInfo.sloganText}
                            onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, sloganText: e.target.value})}
                            className="w-full border p-2 rounded"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 mb-1">宣传语 (英文)</label>
                          <input 
                            type="text" value={tempCompanyInfo.sloganTextEN}
                            onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, sloganTextEN: e.target.value})}
                            className="w-full border p-2 rounded"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* FOOTER SETTINGS */}
                {settingsTab === 'footer' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">联系电话</label>
                          <input 
                            type="text" value={tempCompanyInfo.footerPhone}
                            onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, footerPhone: e.target.value})}
                            className="w-full border p-2 rounded"
                          />
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">联系邮箱</label>
                          <input 
                            type="text" value={tempCompanyInfo.footerEmail}
                            onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, footerEmail: e.target.value})}
                            className="w-full border p-2 rounded"
                          />
                       </div>
                       <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-slate-700 mb-1">公司地址 (中文)</label>
                          <textarea 
                            value={tempCompanyInfo.footerAddress}
                            onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, footerAddress: e.target.value})}
                            className="w-full border p-2 rounded h-20"
                          />
                       </div>
                       <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-slate-700 mb-1">公司地址 (英文)</label>
                          <textarea 
                            value={tempCompanyInfo.footerAddressEN}
                            onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, footerAddressEN: e.target.value})}
                            className="w-full border p-2 rounded h-20"
                          />
                       </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                       <h4 className="font-bold text-slate-800 mb-4 flex items-center"><Link2 size={16} className="mr-2"/> 合作伙伴 & 链接 (每行一个)</h4>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">合作伙伴列表 (中文)</label>
                            <textarea 
                              value={tempCompanyInfo.footerPartners}
                              onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, footerPartners: e.target.value})}
                              className="w-full border p-2 rounded h-32 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">合作伙伴列表 (英文)</label>
                            <textarea 
                              value={tempCompanyInfo.footerPartnersEN}
                              onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, footerPartnersEN: e.target.value})}
                              className="w-full border p-2 rounded h-32 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">底部快速链接 (中文)</label>
                            <textarea 
                              value={tempCompanyInfo.footerLinks}
                              onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, footerLinks: e.target.value})}
                              className="w-full border p-2 rounded h-32 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1">底部快速链接 (英文)</label>
                            <textarea 
                              value={tempCompanyInfo.footerLinksEN}
                              onChange={(e) => setTempCompanyInfo({...tempCompanyInfo, footerLinksEN: e.target.value})}
                              className="w-full border p-2 rounded h-32 text-xs"
                            />
                          </div>
                       </div>
                    </div>
                  </div>
                )}

                <div className="pt-4 flex justify-end">
                   <button 
                    type="submit" 
                    className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-600/30 transition-all"
                  >
                    <Save size={18} className="mr-2" /> 保存设置
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;