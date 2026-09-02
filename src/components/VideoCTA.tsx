import React from 'react';
import { ArrowUpRight, MessageCircle, MapPin } from 'lucide-react';

export default function VideoCTA() {
  return (
    <section className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="relative max-w-[1536px] min-h-[16rem] md:min-h-[18rem] lg:min-h-[20rem] mx-auto rounded-3xl md:rounded-[2.5rem] overflow-hidden bg-[#4c5a84] isolate flex items-center shadow-2xl shadow-slate-900/10 border border-white/20">
        
        {/* Background Video */}
        <video 
          src="https://res.cloudinary.com/dalwymbky/video/upload/v1782348402/v3_hgipc8.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center -z-30 pointer-events-none"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#171f2d]/95 via-[#1e325a]/85 to-[#243c6d]/75" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_50%,rgba(212,163,26,0.18)_0%,transparent_60%)]" />

        {/* Content */}
        <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-white">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/25 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
              ✦ Momentos Únicos em Alagoas
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-balance">
              Você não precisa deixar o seu descanso para depois.
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-white/85 max-w-xl leading-relaxed">
              A Estrela do Francês é o ponto de partida ideal para viver dias incríveis de praia, descanso e conexões verdadeiras.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a 
              href="https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20reservar%20uma%20estadia."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white text-[#1e325a] font-bold text-sm md:text-base shadow-xl hover:bg-amber-50 hover:-translate-y-0.5 transition-all duration-200"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span>Agendar Estadia</span>
              <div className="w-5 h-5 rounded-full bg-[#d4a31a] text-white flex items-center justify-center">
                <ArrowUpRight size={13} />
              </div>
            </a>

            <a 
              href="https://maps.app.goo.gl/NBvw2Lnw9wrBBLrN7?g_st=ic"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm md:text-base border border-white/30 backdrop-blur-md transition-all duration-200"
            >
              <MapPin size={16} />
              <span>Como Chegar</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
