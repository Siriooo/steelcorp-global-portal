export const CONFIG = {
  // 系统集成链接
  LINKS: {
    OA: 'http://192.168.10.4:8086',
    MES: 'http://192.168.10.5:8060',
  },
  
  // API 配置
  API: {
    BASE_URL: (import.meta.env.VITE_API_BASE_URL as string) || 'http://192.168.14.188:5000',
    UPLOAD_URL: 'http://192.168.14.188:5000/api/upload', // 新增上传接口地址
  },

  // 认证配置
  AUTH: {
    USERNAME: 'admin',
    DEFAULT_PASSWORD: '123456', 
  },

  // 上传限制
  UPLOAD: {
    MAX_IMAGE_SIZE: 300 * 1024, // 300KB (Base64)
    MAX_PDF_SIZE: 500 * 1024,   // 500KB (Base64)
    MAX_VIDEO_SIZE: 1024 * 1024 * 1024, // 1GB (Server Upload)
    ERROR_MSG: '文件过大！'
  }
};