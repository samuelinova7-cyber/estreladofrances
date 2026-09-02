import React from 'react';
import { Sparkles, Compass, Waves, HeartHandshake, ChefHat, Bed, ShieldCheck, Sun } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-white p-8 sm:p-12 md:p-16 border border-[#606e88]/10 shadow-xl shadow-stone-200/50">
        
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[#5f6470] text-xs font-semibold uppercase tracking-widest border border-slate-200 mb-4 shadow-xs">
            <Compass size={13} className="text-[#004ca3]" />
            <span>O Refúgio Perfeito para Aventureiros & Exploradores</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a3240] tracking-tight leading-tight mb-3">
            O Ponto de Encontro da Aventura com o Conforto
          </h2>

          <p className="text-xl md:text-2xl font-editorial italic text-[#d4a31a] mb-8 font-normal">
            A sua base acolhedora na Praia do Francês com liberdade total.
          </p>

          <p className="text-sm md:text-base text-[#5e6470] max-w-2xl mx-auto mb-10 leading-relaxed">
            Seja pegando ondas no mar aberto, mergulhando nos corais ou desbravando o litoral sul de Alagoas, você precisa de um lugar gostoso, seguro e equipado para recarregar as energias.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left my-4">
            
            <div className="p-6 rounded-3xl bg-[#f7f7f5] border border-slate-200/60 shadow-xs flex gap-4 transition-all hover:border-[#004ca3]/30">
              <div className="w-12 h-12 rounded-2xl bg-blue-100/80 text-[#004ca3] flex items-center justify-center shrink-0">
                <Compass size={22} />
              </div>
              <div>
                <h3 className="font-bold text-[#2a3240] text-base mb-1">Base Ideal para Aventureiros</h3>
                <p className="text-sm text-[#5e6470] leading-relaxed">
                  Próxima das melhores praias de surfe, piscinas naturais e lagoas de Alagoas. Localização estratégica e segura para quem ama explorar.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#f7f7f5] border border-slate-200/60 shadow-xs flex gap-4 transition-all hover:border-amber-400/50">
              <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-[#d4a31a] flex items-center justify-center shrink-0">
                <Bed size={22} />
              </div>
              <div>
                <h3 className="font-bold text-[#2a3240] text-base mb-1">Conforto & Descanso Merecido</h3>
                <p className="text-sm text-[#5e6470] leading-relaxed">
                  Quartos confortáveis e arejados com ventilador, ambiente tranquilo, descanso garantido e banho relaxante pós-praia.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#f7f7f5] border border-slate-200/60 shadow-xs flex gap-4 transition-all hover:border-emerald-400/50">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 text-emerald-700 flex items-center justify-center shrink-0">
                <ChefHat size={22} />
              </div>
              <div>
                <h3 className="font-bold text-[#2a3240] text-base mb-1">Liberdade para Cozinhar no Local</h3>
                <p className="text-sm text-[#5e6470] leading-relaxed">
                  Cozinha compartilhada equipada com fogão, geladeira, micro-ondas e utensílios para preparar suas refeições com economia e autonomia.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#f7f7f5] border border-slate-200/60 shadow-xs flex gap-4 transition-all hover:border-purple-400/50">
              <div className="w-12 h-12 rounded-2xl bg-purple-100/80 text-purple-700 flex items-center justify-center shrink-0">
                <HeartHandshake size={22} />
              </div>
              <div>
                <h3 className="font-bold text-[#2a3240] text-base mb-1">Vibe Acolhedora & Conexões</h3>
                <p className="text-sm text-[#5e6470] leading-relaxed">
                  Atendimento familiar e receptivo. Espaço perfeito para trocar dicas de roteiros com outros viajantes em uma atmosfera leve e segura.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
