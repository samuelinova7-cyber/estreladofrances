import React from 'react';
import { Coffee, Sparkles, Clock, Utensils, Heart, CheckCircle2, ArrowUpRight, Sun, ChefHat, Refrigerator, Flame, ShieldCheck, Compass } from 'lucide-react';
import breakfastImg from '../assets/images/regional_breakfast_spread_1788377283899.jpg';
import kitchenImg from '../assets/images/shared_guest_kitchen_1788377296457.jpg';

const breakfastItems = [
  {
    title: "Tapiocas Feitas na Hora",
    desc: "Massa leve e crocante, recheada quentinha ao seu gosto no momento do pedido.",
    badge: "Tradicional"
  },
  {
    title: "Cuscuz Nordestino com Queijo Coalho",
    desc: "Servido fumegante com manteiga de garrafa e queijo coalho derretido.",
    badge: "Favorito"
  },
  {
    title: "Frutas Tropicais da Estação",
    desc: "Abacaxi docinho, melancia, mamão e melão frescos todos os dias para dar energia.",
    badge: "100% Fresco"
  },
  {
    title: "Bolos Caseiros & Regionais",
    desc: "Bolo de macaxeira cremoso, bolo de milho e pães artesanais variados.",
    badge: "Caseiro"
  },
  {
    title: "Café Passado & Sucos Naturais",
    desc: "Café quentinho, leite fresco e sucos de frutas da terra (cajá, graviola, acerola).",
    badge: "Energia"
  },
  {
    title: "Ovos Mexidos & Frios",
    desc: "Preparados com carinho para garantir proteína e disposição para o dia de praia e aventuras.",
    badge: "Completo"
  }
];

export default function Breakfast() {
  return (
    <section id="cafe" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-white p-6 sm:p-10 md:p-14 border border-[#606e88]/10 shadow-xl shadow-stone-200/50">
        
        {/* Section Top Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-[#b88c12] text-xs font-semibold uppercase tracking-widest border border-amber-200/80 mb-3 shadow-xs">
            <Coffee size={13} className="text-[#d4a31a]" />
            <span>Alimentação & Autonomia do Hóspede</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a3240] tracking-tight leading-tight">
            Café da Manhã Regional & Liberdade para Cozinhar
          </h2>
          
          <p className="mt-3 text-base md:text-lg text-[#5e6470] max-w-2xl mx-auto leading-relaxed">
            Feito sob medida para aventureiros e viajantes que buscam conforto: tome um café típico nordestino ou prepare suas próprias refeições na nossa cozinha equipada.
          </p>
        </div>

        {/* 1. Regional Breakfast Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto mb-14">
          
          {/* Left Visual Highlight Box with Real Regional Breakfast Photo */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-2xl bg-stone-900 border border-black/10 min-h-[380px] md:min-h-[440px] flex flex-col justify-between p-6 sm:p-8 text-white group">
            {/* Background Image of Brazilian/Nordic Breakfast */}
            <img 
              src={breakfastImg} 
              alt="Mesa de Café da Manhã Regional na Pousada Estrela do Francês" 
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20 pointer-events-none" />

            {/* Top Badge inside visual */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3 py-1.5 rounded-full bg-amber-500/90 text-[#1a1f2c] font-extrabold text-xs flex items-center gap-1.5 shadow-md">
                <Sun size={14} />
                <span>Café da Manhã Típico</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
                07:30 às 09:30
              </span>
            </div>

            {/* Bottom pricing & text inside visual */}
            <div className="relative z-10">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                R$ 20,00 <span className="text-sm font-normal text-amber-300">/ por pessoa</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                Opção contratada à parte ou na reserva para você ter total flexibilidade durante sua estadia.
              </p>
            </div>
          </div>

          {/* Right Detailed Items Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {breakfastItems.map((item, idx) => (
                <div 
                  key={idx} 
                  className="p-4 rounded-2xl bg-[#f7f7f5] border border-slate-200/70 shadow-xs hover:border-amber-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-sm text-[#2a3240]">{item.title}</h3>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-bold text-[#004ca3] shrink-0">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#5e6470] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Benefits Banner */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-200/80 text-amber-900 flex items-center justify-center shrink-0">
                  <Coffee size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#2a3240]">Servido todos os dias</div>
                  <div className="text-xs text-[#5e6470]">No salão de café da pousada antes do seu dia de praia ou passeios</div>
                </div>
              </div>

              <a 
                href="https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20adicionar%20o%20café%20da%20manhã%20regional%20na%20minha%20reserva."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#004ca3] hover:bg-[#1e325a] text-white text-xs font-bold shadow-md transition-all shrink-0"
              >
                <span>Adicionar à Reserva</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

          </div>

        </div>

        {/* 2. Cozinha dos Hóspedes: Opção de Cozinhar no Local (Foco Aventureiro / Custo-Benefício) */}
        <div className="max-w-6xl mx-auto rounded-3xl p-6 sm:p-8 md:p-10 bg-gradient-to-br from-[#1e325a] via-[#1a2b4c] to-[#0f1b30] text-white shadow-2xl relative overflow-hidden">
          
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Description (7 cols) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider border border-white/15 mb-3.5 backdrop-blur-md">
                <ChefHat size={14} />
                <span>Opção de Cozinhar no Local</span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
                Cozinha Compartilhada Equipada para Hóspedes
              </h3>

              <p className="text-sm sm:text-base text-stone-200 leading-relaxed mb-6 font-normal">
                Perfeita para aventureiros, surfistas e viajantes que valorizam liberdade e economia. Volte das praias ou trilhas e sinta-se em casa preparando suas próprias receitas, lanches e bebidas a qualquer hora.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm flex items-start gap-3">
                  <Flame size={18} className="text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-white">Fogão & Micro-ondas</h4>
                    <p className="text-[11px] text-stone-300">Prontos para você esquentar, cozinhar ou fazer refeições rápidas.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm flex items-start gap-3">
                  <Refrigerator size={18} className="text-blue-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-white">Geladeira para Hóspedes</h4>
                    <p className="text-[11px] text-stone-300">Espaço para armazenar suas bebidas, frutas e alimentos com segurança.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm flex items-start gap-3">
                  <Utensils size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-white">Utensílios & Panelas</h4>
                    <p className="text-[11px] text-stone-300">Pratos, copos, talheres e panelas limpos e à disposição de todos.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm flex items-start gap-3">
                  <Compass size={18} className="text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-white">Economia & Praticidade</h4>
                    <p className="text-[11px] text-stone-300">Mais liberdade para sua rotina de viagem sem depender só de restaurantes.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-300 font-medium">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <CheckCircle2 size={14} /> Uso Livre para Todos os Hóspedes
                </span>
                <span>•</span>
                <span>Basta manter limpo o que usar para a boa convivência!</span>
              </div>
            </div>

            {/* Right Photo (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-white/20 group">
                <img 
                  src={kitchenImg} 
                  alt="Cozinha Equipada para Hóspedes na Estrela do Francês" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold inline-flex items-center gap-1.5 mb-1">
                    <ChefHat size={13} className="text-amber-400" />
                    <span>Espaço Compartilhado Aconchegante</span>
                  </div>
                  <p className="text-xs text-white/90 font-medium">Cozinhe suas receitas favoritas com amigos ou outros viajantes</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
