import React from 'react';
import { Anchor, Shield, Sparkles, Heart, Compass, CheckCircle2 } from 'lucide-react';

export default function Legacy() {
  return (
    <section id="sobre" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#f7f7f5] overflow-hidden border border-white shadow-xl shadow-stone-300/40 grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* Visual / Window Side (5 cols) */}
        <div className="lg:col-span-5 p-4 sm:p-6 lg:p-8 flex items-stretch">
          <div className="relative w-full min-h-[380px] lg:min-h-[500px] rounded-2xl md:rounded-3xl overflow-hidden bg-stone-800 shadow-xl flex flex-col justify-between border border-black/10 group">
            
            {/* Window Chrome Header with 3 dots */}
            <div className="relative z-20 p-4 flex items-center justify-between bg-black/30 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[11px] font-bold text-white/80 tracking-wide uppercase">Estrela do Francês • Refúgio</span>
            </div>

            {/* Background Image */}
            <img 
              src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667977/WhatsApp_Image_2026-07-21_at_5.59.51_PM_gjpsry.jpg" 
              alt="Pousada Estrela do Francês" 
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Bottom Caption inside window */}
            <div className="relative z-20 p-6 text-white">
              <span className="inline-block px-3 py-1 rounded-full bg-[#d4a31a] text-stone-900 font-extrabold text-xs mb-2">
                Praia do Francês, AL
              </span>
              <p className="font-editorial text-lg md:text-xl italic text-white/95 leading-snug">
                “O ponto de encontro entre o sossego e a energia do litoral alagoano.”
              </p>
            </div>
          </div>
        </div>

        {/* Copy Side (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#5f6470] text-xs font-semibold uppercase tracking-widest border border-slate-200/80 mb-4 shadow-xs self-start">
            <Compass size={13} className="text-[#004ca3]" />
            <span>Nossa História & Essência</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2a3240] tracking-tight leading-tight mb-2">
            O Legado da Estrela do Francês
          </h2>
          
          <p className="text-lg md:text-xl font-medium text-[#d4a31a] mb-8 font-editorial italic">
            Um refúgio para quem busca experiências autênticas
          </p>

          <div className="space-y-6 text-sm md:text-base text-[#5e6470] leading-relaxed">
            
            {/* História */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/60 shadow-xs">
              <h3 className="font-bold text-base text-[#2a3240] flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-[#004ca3]" />
                História
              </h3>
              <p>
                A história da Estrela do Francês nasce da paixão por receber bem e oferecer um refúgio autêntico na Praia do Francês. Nosso propósito é unir a tranquilidade de uma pousada com a energia vibrante de um hostel.
              </p>
            </div>

            {/* Nossa Missão */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/60 shadow-xs">
              <h3 className="font-bold text-base text-[#2a3240] flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-[#d4a31a]" />
                Nossa Missão
              </h3>
              <p>
                Criar o ponto de encontro perfeito na Praia do Francês. Acreditamos que viajar é sobre criar conexões — seja com o lugar, com as pessoas ou consigo mesmo. A Estrela do Francês é onde você encontra o seu ritmo.
              </p>
            </div>

            {/* O Que Você Encontra */}
            <div className="pt-2">
              <h3 className="font-bold text-base text-[#2a3240] mb-3">O Que Você Encontra:</h3>
              <ul className="space-y-2.5">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-50 text-[#004ca3] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ⚓
                  </span>
                  <span>Elementos que remetem à navegação e ao acolhimento caloroso, adaptados ao frescor do nosso litoral.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-50 text-[#d4a31a] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    🛡️
                  </span>
                  <span>Um ambiente planejado para quem valoriza a exclusividade, a paz, a segurança e a conexão com o mar.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
