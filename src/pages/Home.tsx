import { useState, useEffect } from 'react';
import { 
  Youtube, 
  Settings, 
  MessageCircle, 
  Globe, 
  BookOpen, 
  ExternalLink,
  ChevronRight,
  Instagram,
  Twitter,
  Linkedin,
  ArrowUpRight
} from 'lucide-react';
import CarAvatar from '../components/CarAvatar';

const Home = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#020617] text-slate-200 p-4 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* Decoración de fondo */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-blue-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]"></div>
      </div>

      <main className={`max-w-xl mx-auto z-10 relative transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Header */}
        <header className="flex flex-col items-center mb-8 bg-slate-900/40 backdrop-blur-2xl border border-slate-800/50 rounded-4xl p-6 text-center">
          <div className="w-full">
            <CarAvatar />
          </div>
          <div className="mt-2">
            <span className="text-blue-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-1 block">Elite Automotive</span>
            <h1 className="text-3xl font-black text-white leading-tight mb-2 uppercase italic">Garage<br/>Experience</h1>
            <p className="text-slate-400 text-xs leading-relaxed max-w-[240px] mx-auto">
              Lujo, potencia y servicio exclusivo al alcance de tu mano.
            </p>
          </div>
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 auto-rows-[140px] md:auto-rows-[160px]">
          
          {/* YouTube */}
          <a href="#" className="col-span-2 row-span-2 group relative overflow-hidden rounded-4xl bg-linear-to-br from-red-600 to-red-900 p-6 flex flex-col justify-end transition-all active:scale-95 shadow-xl shadow-red-900/20">
            <Youtube className="absolute top-6 right-6 w-10 h-10 text-white/30" />
            <h3 className="text-2xl font-bold text-white mb-1">YouTube</h3>
            <p className="text-white/70 text-xs max-w-[180px]">Reviews y tutoriales de alta gama en 4K.</p>
            <div className="mt-4 flex items-center text-white font-bold text-[10px] tracking-widest uppercase">
              REPRODUCIR <ArrowUpRight className="ml-1 w-3 h-3" />
            </div>
          </a>

          {/* WhatsApp */}
          <a href="#" className="group relative overflow-hidden rounded-[2.5rem] bg-emerald-500/10 border border-emerald-500/20 p-5 flex flex-col justify-between active:scale-95 transition-all">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h3 className="font-bold text-emerald-400 text-sm">WhatsApp</h3>
              <p className="text-[10px] text-slate-500 leading-tight">Chat directo 24/7.</p>
            </div>
          </a>

          {/* Catálogo */}
          <a href="#" className="group relative overflow-hidden rounded-[2.5rem] bg-slate-900 border border-slate-800 p-5 flex flex-col justify-between active:scale-95 transition-all hover:border-blue-500/30">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">Catálogo</h3>
              <p className="text-[10px] text-slate-500 leading-tight">Flota exclusiva 2024.</p>
            </div>
          </a>

          {/* Web */}
          <a href="#" className="group relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex items-center justify-between active:scale-95 transition-all">
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-indigo-400" />
              <span className="font-bold text-[11px] uppercase tracking-tighter">Web Oficial</span>
            </div>
            <ChevronRight className="w-3 h-3 text-slate-600" />
          </a>

          {/* Repuestos */}
          <a href="#" className="group relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex items-center justify-between active:scale-95 transition-all">
            <div className="flex items-center space-x-2">
              <Settings className="w-4 h-4 text-amber-400" />
              <span className="font-bold text-[11px] uppercase tracking-tighter">Repuestos</span>
            </div>
            <ChevronRight className="w-3 h-3 text-slate-600" />
          </a>

          {/* Portal */}
          <a href="#" className="col-span-2 group relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex items-center justify-between active:scale-95 transition-all">
            <div className="flex items-center space-x-3">
              <ExternalLink className="w-4 h-4 text-slate-400" />
              <span className="font-bold text-xs uppercase tracking-widest text-slate-300">Acceso Portal Clientes</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
          </a>
        </div>

        {/* Footer */}
        <div className="mt-10 flex flex-col items-center pb-12">
          <div className="flex space-x-6 mb-6">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white active:bg-blue-600 transition-all"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white active:bg-blue-400 transition-all"><Twitter size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white active:bg-blue-800 transition-all"><Linkedin size={18} /></a>
          </div>
          <p className="text-[9px] tracking-[0.5em] text-slate-700 font-black uppercase">Automotive Prestige © 2024</p>
        </div>
      </main>
    </div>
  );
};

export default Home;