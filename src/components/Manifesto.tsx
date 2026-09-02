import React from 'react';
import { ArrowUpRight, MessageCircle, Sparkles, Compass } from 'lucide-react';

export default function Manifesto() {
  return (
    <section className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="relative max-w-[1536px] min-h-[260px] md:min-h-[300px] lg:min-h-[330px] mx-auto rounded-3xl md:rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#4e5d40] via-[#38452f] to-[#253020] text-white p-8 sm:p-12 lg:p-16 flex flex-col items-center justify-center text-center shadow-2xl border border-white/20 isolate">
        
        {/* Atmospheric Glow & Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,163,26,0.18)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-200 text-xs font-semibold uppercase tracking-wider mb-6 border border-white/20 backdrop-blur-md">
            <Compass size={14} />
            <span>Nosso Propósito & Alma</span>
          </div>

          <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight leading-[1.15] text-balance font-editorial italic text-stone-100">
            “Viajar é sobre criar conexões — com o mar, com as pessoas e consigo mesmo. A Estrela do Francês é onde você encontra o seu ritmo.”
          </blockquote>

          <p className="mt-4 text-xs sm:text-sm md:text-base text-stone-300 font-sans tracking-wide">
            O refúgio perfeito entre a tranquilidade de uma pousada e a vibe conectada de um hostel.
          </p>

          <div className="mt-8 flex justify-center">
            <a 
              href="https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#f7f7f5] hover:bg-white text-[#2a3524] font-extrabold text-sm md:text-base shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span>Quero começar meu processo de reserva</span>
              <div className="w-5 h-5 rounded-full bg-[#d4a31a] text-white flex items-center justify-center">
                <ArrowUpRight size={13} />
              </div>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
