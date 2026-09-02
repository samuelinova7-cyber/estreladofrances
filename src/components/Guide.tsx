import React from 'react';
import { Clock, Coffee, Key, Sparkles, ChefHat } from 'lucide-react';

export default function Guide() {
  return (
    <section className="px-3 md:px-5 lg:px-6 py-3 md:py-4 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-white p-6 sm:p-10 md:p-12 border border-[#606e88]/10 shadow-xl shadow-stone-200/50">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[#5e6470] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={13} className="text-[#d4a31a]" />
            <span>Boa Convivência & Hospitalidade</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2a3240] tracking-tight">
            GUIA DO HÓSPEDE
          </h2>
          <p className="mt-2 text-base md:text-lg text-[#5e6470]">
            Regras simples para uma estadia harmoniosa, tranquila e inesquecível
          </p>
        </div>

        {/* 4 Main Highlights Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          
          {/* Check-in */}
          <div className="bg-[#f7f7f5] p-6 rounded-2xl md:rounded-3xl border border-slate-200/60 shadow-xs flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-blue-100/70 text-[#004ca3] flex items-center justify-center mb-3.5 shadow-xs">
              <Key size={22} />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Horário de Entrada</h3>
            <div className="text-xl md:text-2xl font-bold text-[#2a3240] mb-2">Check-in: 14h</div>
            <p className="text-xs text-[#5e6470]">Recepção pronta para receber você e acomodar suas bagagens com carinho.</p>
          </div>

          {/* Check-out */}
          <div className="bg-[#f7f7f5] p-6 rounded-2xl md:rounded-3xl border border-slate-200/60 shadow-xs flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-amber-100/70 text-[#d4a31a] flex items-center justify-center mb-3.5 shadow-xs">
              <Clock size={22} />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Horário de Saída</h3>
            <div className="text-xl md:text-2xl font-bold text-[#2a3240] mb-2">Check-out: 12h</div>
            <p className="text-xs text-[#5e6470]">Fechamento tranquilo com opção de guardar bagagens conforme disponibilidade.</p>
          </div>

          {/* Café da Manhã */}
          <div className="bg-[#f7f7f5] p-6 rounded-2xl md:rounded-3xl border border-slate-200/60 shadow-xs flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100/70 text-emerald-700 flex items-center justify-center mb-3.5 shadow-xs">
              <Coffee size={22} />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Café da Manhã</h3>
            <div className="text-lg md:text-xl font-bold text-[#2a3240] mb-2">07:30 às 09:30</div>
            <p className="text-xs text-[#5e6470]">Café regional nordestino por R$ 20/pessoa para começar o dia com energia.</p>
          </div>

          {/* Cozinha Compartilhada */}
          <div className="bg-[#f7f7f5] p-6 rounded-2xl md:rounded-3xl border border-slate-200/60 shadow-xs flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-purple-100/70 text-purple-700 flex items-center justify-center mb-3.5 shadow-xs">
              <ChefHat size={22} />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Cozinha no Local</h3>
            <div className="text-lg md:text-xl font-bold text-[#2a3240] mb-2">Livre para Hóspedes</div>
            <p className="text-xs text-[#5e6470]">Espaço equipado com fogão e geladeira para preparar suas próprias refeições.</p>
          </div>

        </div>

      </div>
    </section>
  );
}
