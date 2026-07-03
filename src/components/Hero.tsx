import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onNavigate: (section: 'catalog' | 'visualizer' | 'configurator' | 'advisor') => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <div id="hero-section" className="relative bg-slate-950 text-white overflow-hidden py-24 md:py-32">
      {/* Absolute Decorative Background Elements */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-0 -left-1/4 w-[600px] h-[600px] rounded-full bg-amber-500/20 blur-3xl" />
        <div className="absolute bottom-0 -right-1/4 w-[700px] h-[700px] rounded-full bg-blue-500/10 blur-3xl" />
        {/* Subtle geometric carpet loom lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Presentation */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium tracking-wide uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Шедевры ткачества ручной работы</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-slate-100 leading-[1.1]">
                Knot & Loom <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300 italic font-normal">
                  Искусство под ногами
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
                Откройте для себя редчайшие шедевры персидских ткачей, современную скандинавскую шерсть плотного тафтинга и сияющий бамбуковый шелк. Подберите идеальный узор под вашу мебель с помощью умного ИИ или соберите свой ковер.
              </p>
            </motion.div>

            {/* Call To Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => onNavigate('catalog')}
                id="hero-view-catalog-btn"
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 font-medium rounded-md hover:from-amber-500 hover:to-amber-400 transition-all shadow-lg shadow-amber-900/30 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Изучить коллекцию</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => onNavigate('visualizer')}
                id="hero-try-on-btn"
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-900/80 border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white rounded-md transition-all flex items-center justify-center gap-2 hover:bg-slate-800"
              >
                <Eye className="w-4 h-4 text-amber-400" />
                <span>Примерить в комнате</span>
              </button>
            </motion.div>

            {/* Quick Badges / Core features */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-8 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">100%</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Ручная работа</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">800k</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Узлов на м²</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">25 лет</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Гарантии</p>
              </div>
            </motion.div>
          </div>

          {/* Aesthetic Luxury Preview Visual */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-slate-800/80 bg-slate-900 flex flex-col justify-between p-6"
            >
              {/* Artistic Carpet Mockup */}
              <div className="absolute inset-0 bg-gradient-to-b from-amber-950/20 via-slate-950/40 to-slate-950 z-0" />
              
              {/* Elegant Rug Graphic Background represent handknitted carpet */}
              <div className="absolute inset-4 rounded-xl border border-amber-500/20 z-0 bg-radial from-slate-900 via-slate-950 to-amber-950/10 flex items-center justify-center overflow-hidden">
                <div className="w-48 h-48 rounded-full border-[8px] border-amber-500/10 flex items-center justify-center opacity-40">
                  <div className="w-32 h-32 rounded-full border-[4px] border-amber-500/10 rotate-45 flex items-center justify-center">
                    <div className="w-16 h-16 bg-amber-500/5 rotate-12" />
                  </div>
                </div>
                {/* Simulated fringes */}
                <div className="absolute top-0 inset-x-0 h-4 flex justify-between px-6 opacity-30 text-amber-400 text-[6px] font-serif select-none overflow-hidden">
                  {"|||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||"}
                </div>
                <div className="absolute bottom-0 inset-x-0 h-4 flex justify-between px-6 opacity-30 text-amber-400 text-[6px] font-serif select-none overflow-hidden">
                  {"|||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||"}
                </div>
              </div>

              {/* Decorative Luxury Frame Tag */}
              <div className="relative z-10 flex justify-between items-start">
                <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase bg-slate-950/80 px-2 py-1 rounded border border-amber-500/20">
                  КОЛЛЕКЦИЯ '26
                </span>
                <span className="text-[10px] font-mono tracking-widest text-slate-400">
                  KNOT & LOOM
                </span>
              </div>

              {/* Card Foreground Presentation */}
              <div className="relative z-10 bg-slate-950/90 backdrop-blur-md p-5 rounded-xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs font-mono text-amber-400 uppercase tracking-wider">Шёлк и Шерсть</p>
                    <h3 className="text-lg font-serif font-bold text-slate-100">Komorebi Shimmer</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">из Непала</p>
                    <p className="text-sm font-bold text-amber-200">от 32 000 ₽/м²</p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => onNavigate('visualizer')}
                    id="hero-preview-room-action"
                    className="flex-1 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-medium text-amber-300 border border-amber-500/20 hover:border-amber-500/40 rounded transition-all flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Интерактивная примерка</span>
                  </button>
                  <button
                    onClick={() => onNavigate('advisor')}
                    id="hero-chat-designer-action"
                    className="px-3 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 rounded border border-amber-500/20 transition-all flex items-center justify-center"
                    title="Спросить дизайнера"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Glowing floating label */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 right-10 z-20 bg-slate-900 border border-amber-500/30 text-amber-200 text-xs font-mono py-2 px-4 rounded-lg shadow-xl flex items-center gap-2 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>ИИ-стилист в сети</span>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
