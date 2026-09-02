import React from 'react';
import { Instagram, ArrowUpRight, Play, Sparkles } from 'lucide-react';

export default function Social() {
  return (
    <section className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#1a1f2c] text-white p-6 sm:p-10 md:p-14 border border-white/10 shadow-2xl relative overflow-hidden">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-5xl mx-auto">
          
          {/* Left Text / Info */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-white/15 backdrop-blur-md">
              <Instagram size={14} />
              <span>@estreladofrancess</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-white mb-4">
              Siga-nos no Instagram
            </h2>

            <p className="text-base md:text-lg text-slate-300 leading-relaxed mb-8 max-w-lg">
              Acompanhe nosso dia a dia, dicas exclusivas da Praia do Francês, passeios imperdíveis e os bastidores acolhedores da nossa pousada!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="https://www.instagram.com/estreladofrancess" 
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#d4a31a] to-[#e6b830] hover:from-[#c29312] hover:to-[#d4a31a] text-[#171f2d] font-extrabold text-sm md:text-base shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                <Instagram size={18} />
                <span>Seguir @estreladofrances</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Video Mockup / Container */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl bg-black aspect-[9/16] max-h-[480px]">
              <video 
                src="https://res.cloudinary.com/dky9oxhzt/video/upload/v1784668971/WhatsApp_Video_2026-07-21_at_6.22.12_PM_j9calx.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
              
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl glass-dark text-white text-xs flex items-center justify-between">
                <span className="font-semibold truncate">Estrela do Francês Reels</span>
                <span className="text-[10px] text-amber-300 font-bold">Assistir</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
