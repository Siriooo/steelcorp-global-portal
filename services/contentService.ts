import { NewsItem, ProductItem, CompanyInfo, MarketCategoryData, INITIAL_NEWS, INITIAL_PRODUCTS, INITIAL_COMPANY_INFO, INITIAL_MARKET_CATEGORY } from '../types';
import { CONFIG } from '../config';

// 定义在数据库中存储的 Key
const KEYS = {
  NEWS: 'news',
  PRODUCTS: 'products',
  COMPANY_INFO: 'company_info',
  MARKET_COLD: 'market_cold',
  MARKET_SCRAP: 'market_scrap',
  MARKET_HOT: 'market_hot'
};

// --- 通用 API 请求函数 ---

// 从服务器获取内容
export const fetchContent = async (key: string) => {
  try {
    const response = await fetch(`${CONFIG.API.BASE_URL}/api/content/${key}`);
    if (response.ok) {
      const data = await response.json();
      return data; // 如果是 null，说明还没存过
    }
  } catch (error) {
    console.warn(`Error fetching ${key} from server:`, error);
  }
  return null;
};

// 保存内容到服务器
export const saveContent = async (key: string, data: any) => {
  try {
    await fetch(`${CONFIG.API.BASE_URL}/api/content/${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  } catch (error) {
    console.error(`Error saving ${key} to server:`, error);
    alert('保存到服务器失败，请检查后端连接。');
  }
};

// --- 视频上传 (保持不变) ---
export const uploadVideoFile = async (file: File): Promise<string | null> => {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(CONFIG.API.UPLOAD_URL, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) throw new Error('Upload failed');
    const data = await response.json();
    return data.url;
  } catch (error) {
    console.error('Video upload error:', error);
    alert('视频上传失败，请确保后台服务已启动。');
    return null;
  }
};

// --- 具体的业务函数 (适配旧代码调用) ---
// 注意：现在获取数据主要依靠 App.tsx 中的统一加载，这里的同步 get 方法已不再是主要数据源

export const saveNews = (news: NewsItem[]) => saveContent(KEYS.NEWS, news);
export const saveProducts = (products: ProductItem[]) => saveContent(KEYS.PRODUCTS, products);
export const saveCompanyInfo = (info: CompanyInfo) => saveContent(KEYS.COMPANY_INFO, info);

// 市场数据特殊处理：API 读取优先，Server 存储为备份
export const fetchLiveMarketData = async (): Promise<{cold: MarketCategoryData, hot: MarketCategoryData, scrap: MarketCategoryData} | null> => {
  try {
    const response = await fetch(`${CONFIG.API.BASE_URL}/api/market-data`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.warn("Could not connect to database API.", error);
    return null;
  }
};

export const saveMarketData = (type: 'cold' | 'scrap' | 'hot', data: MarketCategoryData) => {
  let key = KEYS.MARKET_COLD;
  if (type === 'scrap') key = KEYS.MARKET_SCRAP;
  if (type === 'hot') key = KEYS.MARKET_HOT;
  saveContent(key, data);
};

// Getters: 为了兼容性保留，但在 App 初始化时我们不再依赖它们来获取持久化数据
// 而是依赖 App.tsx 中的 fetchContent
export const getNews = (): NewsItem[] => INITIAL_NEWS;
export const getProducts = (): ProductItem[] => INITIAL_PRODUCTS;
export const getCompanyInfo = (): CompanyInfo => INITIAL_COMPANY_INFO;
export const getMarketData = (type: string): MarketCategoryData => INITIAL_MARKET_CATEGORY;