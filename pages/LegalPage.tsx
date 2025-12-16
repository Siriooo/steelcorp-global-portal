
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CompanyInfo } from '../types';
import { ArrowLeft, Map, Shield, FileText } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'sitemap';
  companyInfo: CompanyInfo;
  onNavigate: (page: string, params?: any) => void;
  lang: 'CN' | 'EN';
  setLang: (lang: 'CN' | 'EN') => void;
}

const LegalPage: React.FC<LegalPageProps> = ({ type, companyInfo, onNavigate, lang, setLang }) => {
  
  const getTitle = () => {
    switch(type) {
      case 'privacy': return lang === 'CN' ? '隐私政策' : 'Privacy Policy';
      case 'terms': return lang === 'CN' ? '使用条款' : 'Terms of Use';
      case 'sitemap': return lang === 'CN' ? '网站地图' : 'Sitemap';
      default: return '';
    }
  };

  const getIcon = () => {
    switch(type) {
      case 'privacy': return <Shield className="w-12 h-12 text-blue-600 mb-4" />;
      case 'terms': return <FileText className="w-12 h-12 text-blue-600 mb-4" />;
      case 'sitemap': return <Map className="w-12 h-12 text-blue-600 mb-4" />;
      default: return null;
    }
  };

  const renderContent = () => {
    if (type === 'privacy') {
      return lang === 'CN' ? (
        <div className="space-y-6 text-slate-700">
          <p className="text-sm text-slate-500">最近更新日期：2023年12月10日</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">1. 引言</h3>
          <p>SteelCorp Global（以下简称“我们”）非常重视您的隐私。本隐私政策说明了当您访问我们的企业门户网站以及使用相关服务时，我们如何收集、使用、披露和保护您的信息。</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">2. 我们收集的信息</h3>
          <p>为了向您提供更好的服务，我们可能会收集以下类型的信息：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>访问日志：</strong> 包括您的IP地址、浏览器类型、操作系统版本、访问时间以及您在网站上的浏览路径。</li>
            <li><strong>设备信息：</strong> 关于您用于访问我们网站的设备型号和屏幕分辨率等信息。</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8">3. 信息的使用</h3>
          <p>我们收集的信息主要用于：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>维护和优化网站的正常运行及性能。</li>
            <li>分析用户使用习惯，以改进我们的产品展示和市场行情服务。</li>
            <li>保障网站安全，防止欺诈和非法活动。</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8">4. 数据安全</h3>
          <p>我们采取行业标准的安全措施（如HTTPS加密传输）来保护您的信息不被未经授权的访问、披露或破坏。然而，没有任何互联网传输方式是100%安全的。</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8">5. 联系我们</h3>
          <p>如果您对本隐私政策有任何疑问，请通过页面底部的联系方式与我们的法务部门联系。</p>
        </div>
      ) : (
        <div className="space-y-6 text-slate-700">
          <p className="text-sm text-slate-500">Last Updated: December 10, 2023</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">1. Introduction</h3>
          <p>SteelCorp Global ("we", "us", or "our") values your privacy. This Privacy Policy describes how we collect, use, disclose, and protect your information when you visit our corporate portal and use related services.</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">2. Information We Collect</h3>
          <p>To provide you with better service, we may collect the following types of information:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Access Logs:</strong> Including your IP address, browser type, operating system version, access times, and your navigation path through the site.</li>
            <li><strong>Device Information:</strong> Information about the device model and screen resolution you use to access our site.</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8">3. Use of Information</h3>
          <p>The information we collect is primarily used to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Maintain and optimize the proper functioning and performance of the website.</li>
            <li>Analyze user usage patterns to improve our product showcases and market data services.</li>
            <li>Secure the website and prevent fraud and illegal activities.</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8">4. Data Security</h3>
          <p>We implement industry-standard security measures (such as HTTPS encryption) to protect your information from unauthorized access, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8">5. Contact Us</h3>
          <p>If you have any questions about this Privacy Policy, please contact our legal department via the contact information at the bottom of the page.</p>
        </div>
      );
    }

    if (type === 'terms') {
      return lang === 'CN' ? (
        <div className="space-y-6 text-slate-700">
          <h3 className="text-xl font-bold text-slate-900 mt-8">1. 接受条款</h3>
          <p>访问和使用 SteelCorp Global 网站即表示您同意遵守以下条款和条件。如果您不同意这些条款，请勿使用本网站。</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">2. 知识产权声明</h3>
          <p>本网站上的所有内容（包括但不限于文字、图像、图表、Logo、视频和软件代码）均受版权法和其他知识产权法律保护。未经我们书面许可，不得复制、分发或用于商业目的。</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">3. 市场行情免责声明</h3>
          <p>本网站“市场行情”板块提供的数据（包括价格指数、涨跌幅等）仅供一般参考之用。尽管我们努力确保数据的准确性和及时性，但我们不对因依赖这些数据而产生的任何投资损失或商业决策后果承担责任。</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">4. 第三方链接</h3>
          <p>本网站可能包含指向第三方网站（如OA系统、MES系统）的链接。我们不对这些外部网站的内容或安全性负责。</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">5. 法律适用</h3>
          <p>本条款受中华人民共和国法律管辖，并按其解释。</p>
        </div>
      ) : (
        <div className="space-y-6 text-slate-700">
          <h3 className="text-xl font-bold text-slate-900 mt-8">1. Acceptance of Terms</h3>
          <p>By accessing and using the SteelCorp Global website, you agree to comply with the following terms and conditions. If you do not agree to these terms, please do not use this website.</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">2. Intellectual Property</h3>
          <p>All content on this website (including but not limited to text, images, charts, logos, videos, and software code) is protected by copyright and other intellectual property laws. Reproduction, distribution, or use for commercial purposes without our written permission is prohibited.</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">3. Market Data Disclaimer</h3>
          <p>Data provided in the "Market Analysis" section (including price indices, fluctuations, etc.) is for general reference only. While we strive to ensure data accuracy and timeliness, we assume no liability for any investment losses or business decisions made in reliance on this data.</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">4. Third-Party Links</h3>
          <p>This website may contain links to third-party websites (such as OA systems, MES systems). We are not responsible for the content or security of these external sites.</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8">5. Governing Law</h3>
          <p>These terms shall be governed by and construed in accordance with the laws of the People's Republic of China.</p>
        </div>
      );
    }

    if (type === 'sitemap') {
      const links = [
        { name: lang === 'CN' ? '首页' : 'Home', action: () => onNavigate('home') },
        { name: lang === 'CN' ? '新闻中心' : 'News Center', action: () => { onNavigate('home'); setTimeout(() => document.getElementById('news-section')?.scrollIntoView(), 100); } },
        { name: lang === 'CN' ? '产品展示' : 'Products', action: () => { onNavigate('home'); setTimeout(() => document.getElementById('products-section')?.scrollIntoView(), 100); } },
        { name: lang === 'CN' ? '市场行情' : 'Market Data', action: () => { onNavigate('home'); setTimeout(() => document.getElementById('market-section')?.scrollIntoView(), 100); } },
        { name: lang === 'CN' ? '管理员入口' : 'Admin Portal', action: () => onNavigate('admin') },
        // Explicitly linking OA and MES as requested
        { name: lang === 'CN' ? 'OA 办公系统' : 'OA Office System', url: 'http://192.168.10.4:8086' },
        { name: lang === 'CN' ? 'MES 生产系统' : 'MES Production System', url: 'http://192.168.10.5:8060' },
      ];

      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {links.map((link, idx) => (
            <div key={idx} className="p-4 border border-slate-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group shadow-sm">
              {link.action ? (
                <button onClick={link.action} className="text-lg font-medium text-slate-800 group-hover:text-blue-700 w-full text-left flex items-center justify-between">
                  {link.name}
                  <span className="text-slate-300 group-hover:text-blue-400">→</span>
                </button>
              ) : (
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-slate-800 group-hover:text-blue-700 w-full text-left flex items-center justify-between">
                  {link.name}
                  <span className="text-slate-300 group-hover:text-blue-400">↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar 
        onNavigate={onNavigate} 
        currentPage="legal" 
        companyInfo={companyInfo} 
        lang={lang}
        setLang={setLang}
      />
      
      <div className="flex-grow pt-32 px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-3xl mx-auto">
          <button 
            onClick={() => onNavigate('home')} 
            className="group flex items-center text-slate-500 hover:text-blue-600 mb-8 transition-colors text-sm font-medium"
          >
            <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center mr-2 group-hover:border-blue-200 group-hover:bg-blue-50 transition-all">
               <ArrowLeft size={16} />
            </div>
            {lang === 'CN' ? '返回首页' : 'Back to Home'}
          </button>

          <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-8 md:p-12">
            <div className="flex flex-col items-center text-center border-b border-slate-100 pb-8 mb-8">
               {getIcon()}
               <h1 className="text-3xl font-bold text-slate-900">{getTitle()}</h1>
            </div>

            <div className="prose prose-slate max-w-none">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      <Footer lang={lang} companyInfo={companyInfo} onNavigate={onNavigate} />
    </div>
  );
};

export default LegalPage;
