import { useState, useEffect } from 'react';
import {
  Youtube,
  Settings,
  MessageCircle,
  Globe,
  BookOpen,
  Car,
  ChevronRight,
  Instagram,
  Facebook,
  ArrowUpRight
} from 'lucide-react';
import CarAvatar from '../components/CarAvatar';
import TikTokIcon from '../components/TikTokIcon'
import { motion } from 'framer-motion';

const Home = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const cardStyle = "group relative overflow-hidden transition-all duration-500 border border-white/5 bg-slate-900/20 backdrop-blur-md hover:border-white/20";
  const hoverGlow = "hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]";
  const iconAnimation = "group-active:translate-y-[-2px] group-active:scale-110 transition-transform duration-200 icon-vibrate";

  return (
    <div className="min-h-screen w-full bg-[#020617] text-slate-200 p-4 font-sans selection:bg-blue-500/30 overflow-x-hidden">

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-blue-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]"></div>
      </div>

      <main className={`max-w-xl mx-auto z-10 relative transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <header className="relative flex flex-col items-center mb-12 p-8 text-center bg-slate-900/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] overflow-hidden group">

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-blue-500/50 to-transparent" />

          <div className="w-full mb-0 md:mb-4 transform group-hover:scale-105 transition-transform duration-700 relative z-10">
            <CarAvatar />
          </div>

          <div className="mt-4 flex flex-col items-center relative z-10">
            <span className="text-red-600 font-bold tracking-[0.5em] text-[10px] uppercase mb-3 block opacity-90 drop-shadow-[0_0_8px_rgba(220,38,38,0.3)]">
              JAC Motors
            </span>

            <h1 className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-linear-to-b from-white via-slate-200 to-slate-500 leading-none mb-4 uppercase italic tracking-tighter"
              style={{ fontFamily: "'Michroma', sans-serif", letterSpacing: "-0.05em" }}>
              LLENA DE VIDA,<br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-slate-200 to-slate-500">TU VIDA</span>
            </h1>

            <p className="text-slate-400 text-[10px] md:text-xs font-medium leading-relaxed max-w-xs mx-auto uppercase tracking-[0.2em] opacity-80">
              Vehículos Pasajeros <span className="text-red-600/50 mx-1">|</span> Comerciales
            </p>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-3 md:gap-4 auto-rows-[140px] md:auto-rows-[160px]">

          <a href="https://www.youtube.com/channel/UC8ir0JDWwFUV0NPP_j9FLlw" target="_blank" className="col-span-2 row-span-2 group relative overflow-hidden rounded-4xl bg-linear-to-br from-red-600 to-red-900 p-6 flex flex-col justify-end transition-all active:scale-95 shadow-xl shadow-red-900/20">
            <Youtube className={`absolute top-6 right-6 w-10 h-10 text-white/30 transition-all ${iconAnimation}`} />
            <h3 className="text-2xl font-bold text-white mb-1">YouTube</h3>
            <p className="text-white/70 text-xs max-w-45">Reviews y tutoriales de alta gama en 4K.</p>
            <div className="mt-4 flex items-center text-white font-bold text-[10px] tracking-widest uppercase">
              REPRODUCIR <ArrowUpRight className="ml-1 w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </a>

          <a href="#" target="_blank" className={`${cardStyle} rounded-[2.5rem] bg-emerald-500/10 border border-emerald-500/20 p-5 flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]`}>
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <MessageCircle className={`w-5 h-5 text-emerald-500 ${iconAnimation}`} />
            </div>
            <div>
              <h3 className="font-bold text-emerald-400 text-sm">WhatsApp</h3>
              <p className="text-[10px] text-slate-500 leading-tight">Chat directo 24/7.</p>
            </div>
          </a>

          <a href="https://jacvenezuela.com/catalogo/" target="_blank" className={`${cardStyle} rounded-[2.5rem] bg-slate-900 border border-slate-800 p-5 flex flex-col justify-between ${hoverGlow}`}>
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center transition-colors group-hover:bg-blue-500/20">
              <BookOpen className={`w-5 h-5 text-blue-500 ${iconAnimation}`} />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors">Catálogo</h3>
              <p className="text-[10px] text-slate-500 leading-tight">Flota exclusiva 2026.</p>
            </div>
          </a>

          <a href="https://jacvenezuela.com/" target="_blank" className={`${cardStyle} rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex items-center justify-between active:scale-95 transition-all hover:border-white/30`}>
            <div className="flex items-center space-x-2">
              <Globe className={`w-4 h-4 text-indigo-400 ${iconAnimation}`} />
              <span className="font-bold text-[11px] uppercase tracking-tighter">Web Oficial</span>
            </div>
            <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </a>

          <a href="#" target="_blank" className={`${cardStyle} rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex items-center justify-between active:scale-95 transition-all hover:border-white/30`}>
            <div className="flex items-center space-x-2">
              <Settings className={`w-4 h-4 text-amber-400 ${iconAnimation}`} />
              <span className="font-bold text-[11px] uppercase tracking-tighter">Repuestos</span>
            </div>
            <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </a>

          <a href="https://jacvenezuela.com/concesionarios-4815-2/" target="_blank" className="col-span-2 group relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex items-center justify-between active:scale-95 transition-all hover:border-white/30">
            <div className="flex items-center space-x-3">
              <Car className={`w-5 h-5 text-slate-400 ${iconAnimation}`} />
              <span className="font-bold text-xs uppercase tracking-tighter text-slate-300">Concesionarios</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center pb-12">
          <div className="flex space-x-6 mb-10">
            {[
              { Icon: Instagram, href: "https://www.instagram.com/jacmotorsvzla/", color: "hover:bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500" },
              { Icon: Facebook, href: "https://www.facebook.com/people/JAC-Motors-de-Venezuela/100087933361952/", color: "hover:bg-blue-700" },
              { Icon: TikTokIcon, href: "https://www.tiktok.com/@jacmotorsvzla", color: "hover:bg-black hover:border-black" }
            ].map(({ Icon, href, color }, idx) => (
              <motion.a
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}

                whileTap={{ scale: 0.9 }}

                className={`group w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 transition-all duration-300 ${color}`}
              >
                <Icon size={18} className={Icon !== TikTokIcon ? "group-hover:rotate-12 transition-transform group-hover:text-white" : ""} />
              </motion.a>
            ))}
          </div>
          <p className="text-[9px] tracking-[0.5em] text-slate-700 font-black uppercase">JAC Motors © 2026</p>
        </div>
      </main>
    </div>
  );
};

export default Home;