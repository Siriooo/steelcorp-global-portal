import React, { useRef, useEffect, useState } from 'react';
import { ArrowRight, Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';
import { CompanyInfo } from '../types';

interface HeroProps {
  companyInfo: CompanyInfo;
  onNavigate: (page: string) => void;
  lang: 'CN' | 'EN';
}

const Hero: React.FC<HeroProps> = ({ companyInfo, onNavigate, lang }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true); // 默认静音
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 监听全屏变化，控制声音
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFs = !!document.fullscreenElement;
      setIsFullscreen(isFs);
      
      if (videoRef.current) {
        // 逻辑核心：全屏 -> 开启声音；退出全屏 -> 静音
        if (isFs) {
          videoRef.current.muted = false;
          setIsMuted(false);
        } else {
          videoRef.current.muted = true;
          setIsMuted(true);
        }
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // 手动切换全屏
  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // 手动切换静音（备用按钮，虽然需求是全屏自动控制，但提供手动控制更友好）
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-slate-900 group">
      {/* Video 属性解析：
         - loop: 循环播放
         - muted: 默认静音 (必须为true才能自动播放)
         - autoPlay: 自动播放
         - playsInline: 移动端兼容
      */}
      <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={companyInfo.videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-factory-worker-welding-metal-structure-4361-large.mp4"}
        autoPlay
        loop
        muted={true} 
        playsInline
      />
      
      {/* Overlay - Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent z-10"></div>

      {/* Content */}
      <div className="absolute inset-0 z-20 flex items-center container mx-auto px-6">
        <div className="max-w-3xl space-y-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          <div className="inline-block px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full backdrop-blur-sm mb-2">
            <span className="text-blue-400 text-xs font-bold tracking-wider uppercase">
              {lang === 'CN' ? '全球领先的钢铁制造商' : 'World Leading Steel Manufacturer'}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            {lang === 'CN' ? companyInfo.heroTitle : companyInfo.heroTitleEN} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
               {lang === 'CN' ? companyInfo.heroSubtitle : companyInfo.heroSubtitleEN}
            </span>
          </h1>
          
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
             {lang === 'CN' ? companyInfo.sloganText : companyInfo.sloganTextEN}
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => onNavigate('product-detail', '1')}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold flex items-center transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transform hover:-translate-y-1"
            >
              {lang === 'CN' ? '探索产品' : 'Explore Products'} <ArrowRight size={20} className="ml-2" />
            </button>
            <button 
              onClick={() => onNavigate('legal')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg font-bold backdrop-blur-sm transition-all"
            >
              {lang === 'CN' ? '关于我们要' : 'About Us'}
            </button>
          </div>
        </div>
      </div>

      {/* Control Bar (Only shows on hover or interaction) */}
      <div className="absolute bottom-10 right-10 z-30 flex items-center gap-4 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
         {/* 播放/暂停 */}
        <button 
          onClick={togglePlay}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-md text-white hover:bg-blue-600 transition-colors border border-white/20"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        {/* 静音指示器 (点击可手动切换) */}
        <button 
          onClick={toggleMute}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-md text-white hover:bg-blue-600 transition-colors border border-white/20"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>

        {/* 全屏按钮 */}
        <button 
          onClick={toggleFullscreen}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-md text-white hover:bg-blue-600 transition-colors border border-white/20"
          title={lang === 'CN' ? '全屏 (开启声音)' : 'Fullscreen (Unmute)'}
        >
          <Maximize size={20} />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce text-white/50">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;