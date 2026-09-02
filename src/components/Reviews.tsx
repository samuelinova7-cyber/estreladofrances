import React from 'react';
import { motion } from 'motion/react';
import { Star, ArrowUpRight, MessageSquareQuote, CheckCircle2 } from 'lucide-react';

const reviews = [
  { name: "Regivana Dias", text: "Passei alguns dias em Maceió e me hospedei na pousada, lugar limpo e bem organizado, com excelente atendimento. Recomendo custo e benefício justo." },
  { name: "Wellita Farias", text: "Tive uma experiência maravilhosa! O quarto era extremamente limpo, confortável e bem tranquilo, A equipe foi super acolhedora..." },
  { name: "Paulo Moreira", text: "Lugar simples e acolhedor, uma delícia, parabéns." },
  { name: "AIRTON JÚNIOR", text: "Atendimento muito especial, lugar simples porém aconchegante, tudo muito limpo e organizado. Recomendo principalmente pelo baixo custo, parabéns." },
  { name: "Jose Junior", text: "Local aconchegante e receptividade nota mil. Tranquilidade a beira-mar." },
  { name: "Juliana Padilha", text: "Lugar ótimo, muito acessível, limpo e charmoso! Voltaremos com certeza!" },
  { name: "Vanessa K. Lima", text: "Amei a receptividade. Local bastante aconchegante, excelente para quem procura um ambiente tranquilo e próximo à praia. Voltarei com certeza." }
];

export default function Reviews() {
  return (
    <section id="avaliacoes" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0] overflow-hidden">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#f7f7f5] py-10 md:py-16 px-4 md:px-8 border border-white shadow-xl shadow-stone-300/40">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#5f6470] text-xs font-semibold uppercase tracking-widest border border-slate-200/80 mb-3 shadow-xs">
            <Star size={13} className="fill-[#d4a31a] text-[#d4a31a]" />
            <span>Avaliações Verificadas</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a3240] tracking-tight leading-tight">
            O QUE DIZEM NOSSOS CLIENTES
          </h2>
          
          <p className="mt-3 text-base md:text-lg text-[#5e6470] italic">
            "A experiência real de quem já navegou por nossas águas."
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 p-3 px-5 rounded-2xl bg-white border border-slate-200/70 shadow-sm">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-[#d4a31a] text-[#d4a31a]" />
              ))}
            </div>
            <span className="font-extrabold text-[#2a3240] text-base">5.0 / 5.0</span>
            <span className="text-xs text-slate-500 font-medium">(Google Reviews)</span>
          </div>
        </div>

        {/* Continuous Infinite Scrolling Row */}
        <div className="relative w-full overflow-hidden mask-gradient-x">
          <motion.div 
            className="flex gap-5 py-4 cursor-grab active:cursor-grabbing"
            animate={{ x: [0, -1800] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            whileHover={{ animationPlayState: 'paused' }}
          >
            {[...reviews, ...reviews, ...reviews].map((r, i) => (
              <div 
                key={i} 
                className="bg-white p-6 md:p-7 rounded-2xl md:rounded-3xl border border-[#606e88]/10 shadow-lg shadow-slate-200/40 min-w-[310px] w-[310px] md:min-w-[360px] md:w-[360px] flex flex-col justify-between shrink-0 hover:border-amber-300/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} size={14} className="fill-[#d4a31a] text-[#d4a31a]" />
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <CheckCircle2 size={12} />
                      <span>Google</span>
                    </div>
                  </div>
                  
                  <p className="text-sm md:text-base text-[#5e6470] italic leading-relaxed mb-6 font-normal">
                    "{r.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-bold text-sm text-[#004ca3]">{r.name}</span>
                  <span className="text-[11px] text-slate-400">Hóspede Satisfeito</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10 md:mt-12">
          <a 
            href="https://g.page/r/CXRfX4p6vMzCEAE/review" 
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#d4a31a] hover:bg-[#b88c12] text-white font-bold text-sm md:text-base shadow-xl shadow-amber-500/20 hover:-translate-y-0.5 transition-all duration-200"
          >
            <span>Avaliar no Google com 5 Estrelas</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}
