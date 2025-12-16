
export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: '集团要闻' | '公司资讯';
  summary: string;
  content?: string;
  imageUrl?: string; // URL for the news header image
  pdfUrl?: string;   // URL/Base64 for the attached PDF
}

export interface ProductItem {
  id: string;
  name: string;
  image: string;
  description: string; // Short description for the card
  detail?: string;     // Long description for the detail page
  pdfUrl?: string;     // URL/Base64 for the attached product manual PDF
}

export interface MarketDataPoint {
  name: string;
  value: number;
  uv?: number; // Optional now
}

export interface MarketCategoryData {
  title: string;
  date: string;
  items: MarketDataPoint[];
}

export interface CompanyInfo {
  name: string;
  englishName: string;
  logoText: string;
  logoUrl: string;
  useLogoImage: boolean;
  videoUrl?: string;
  
  // Hero Section Text
  heroTitle: string;
  heroSubtitle: string;
  heroTitleEN: string;
  heroSubtitleEN: string;

  // Slogan Section Text
  sloganText: string;
  sloganTextEN: string;

  // Footer Info
  footerAddress: string;
  footerAddressEN: string;
  footerPhone: string;
  footerEmail: string;
  footerPartners: string; // Newline separated for easy editing
  footerPartnersEN: string;
  footerLinks: string;    // Newline separated
  footerLinksEN: string;

  // Data Configuration
  marketBaseUrl?: string; // Base URL folder to fetch json files
}

export interface AppState {
  news: NewsItem[];
  products: ProductItem[];
  companyInfo: CompanyInfo;
  // New Market Data Structures
  marketCold: MarketCategoryData;
  marketScrap: MarketCategoryData;
  marketHot: MarketCategoryData;
}

export const INITIAL_COMPANY_INFO: CompanyInfo = {
  name: 'STEELCORP',
  englishName: 'Global Industries Ltd.',
  logoText: 'S',
  logoUrl: '',
  useLogoImage: false,
  videoUrl: 'https://videos.pexels.com/video-files/856983/856983-hd_1920_1080_25fps.mp4',
  
  heroTitle: '锻造未来',
  heroSubtitle: '每一块合金不仅是创新，更是力量。',
  heroTitleEN: 'Forging the Future',
  heroSubtitleEN: 'Every alloy is not just innovation, but strength.',
  
  sloganText: '以**韧性**和**创新**构建可持续发展的世界。',
  sloganTextEN: 'Building a sustainable world with **Resilience** and **Innovation**.',

  footerAddress: '中国辽宁省鞍山市\n铁西区工业大道888号',
  footerAddressEN: '888 Industrial Ave, Tiexi District\nAnshan, Liaoning, China',
  footerPhone: '+86 (0412) 123-4567',
  footerEmail: 'contact@steelcorp.cn',
  
  footerPartners: '全球矿业联盟\n生态钢铁倡议\n汽车构造集团\n海事物流有限公司',
  footerPartnersEN: 'Global Mining Alliance\nEco-Steel Initiative\nAutoStruct Group\nMaritime Logistics Ltd',
  
  footerLinks: '投资者关系\n可持续发展报告\n招贤纳士\n法律声明',
  footerLinksEN: 'Investor Relations\nSustainability Report\nCareers\nLegal Notice',

  marketBaseUrl: '' // Default empty
};

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: '1',
    title: '集团实现碳中和重要里程碑',
    date: '2023-10-24',
    category: '集团要闻',
    summary: '我们的主要生产基地已同比减少40%的碳排放，引领行业绿色转型。',
    imageUrl: 'https://picsum.photos/seed/news1/800/500'
  },
  {
    id: '2',
    title: '年度股东大会将于十一月举行',
    date: '2023-10-20',
    category: '集团要闻',
    summary: '诚邀各位股东通过线上或线下方式参加于总部举行的年度股东大会。'
  },
  {
    id: '3',
    title: '发布新型高强度合金材料',
    date: '2023-10-15',
    category: '公司资讯',
    summary: '以更轻、更强的钢材变体彻底改变汽车制造行业标准。'
  },
  {
    id: '4',
    title: '季度安全生产报告发布',
    date: '2023-10-10',
    category: '公司资讯',
    summary: '北方工厂庆祝连续500天无损工事故，树立安全生产新标杆。'
  }
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: '1',
    name: '超高强钢',
    image: 'https://picsum.photos/seed/steel1/600/400',
    description: '用于汽车安全组件的先进钢材，提供卓越的保护性能。',
    detail: '我们的超高强钢采用最先进的冶炼技术，屈服强度超过1000MPa。它不仅减轻了车身重量，降低了油耗，更在碰撞测试中表现出卓越的吸能效果，是现代汽车制造的首选材料。'
  },
  {
    id: '2',
    name: '耐腐蚀中厚板',
    image: 'https://picsum.photos/seed/steel2/600/400',
    description: '海洋工程及船舶制造的理想选择，经久耐用。',
    detail: '专为极端海洋环境设计，添加了特殊的合金元素以抵抗海水腐蚀。经过严格的盐雾测试，寿命是普通钢材的3倍以上，广泛应用于海上钻井平台和远洋货轮。'
  },
  {
    id: '3',
    name: '冷轧卷板',
    image: 'https://picsum.photos/seed/steel3/600/400',
    description: '具有极高的表面质量，广泛应用于消费电子产品外壳。'
  },
  {
    id: '4',
    name: '结构钢梁',
    image: 'https://picsum.photos/seed/steel4/600/400',
    description: '现代摩天大楼和大型桥梁的脊梁，支撑城市天际线。'
  },
  {
    id: '5',
    name: '镀锌钢丝',
    image: 'https://picsum.photos/seed/steel5/600/400',
    description: '农业及工业用途的耐用线材解决方案。'
  }
];

// Initial Empty Data
export const INITIAL_MARKET_CATEGORY: MarketCategoryData = {
  title: '暂无数据',
  date: '-',
  items: []
};
