import React from 'react';
import MediaCarousel from './MediaCarousel';
import { Wifi, Sparkles, Coffee, Shield, Compass, ArrowUpRight, ChefHat, Waves, Utensils } from 'lucide-react';
import kitchenImg from '../assets/images/shared_guest_kitchen_1788377296457.jpg';

const images = [
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667977/WhatsApp_Image_2026-07-21_at_5.59.51_PM_gjpsry.jpg", type: "image" },
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667977/WhatsApp_Image_2026-07-21_at_5.59.51_PM_1_gfqej0.jpg", type: "image" },
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667966/WhatsApp_Image_2026-07-21_at_5.59.52_PM_cnqupc.jpg", type: "image" },
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667965/WhatsApp_Image_2026-07-21_at_5.59.52_PM_1_vajo0w.jpg", type: "image" },
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667965/WhatsApp_Image_2026-07-21_at_5.59.53_PM_gjylhw.jpg", type: "image" }
];

export default function Carousel() {
  return (
    <section id="estrutura" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#f7f7f5] p-6 sm:p-10 md:p-14 border border-white shadow-xl shadow-stone-300/40">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#5f6470] text-xs font-semibold uppercase tracking-widest border border-slate-200/80 mb-3 shadow-xs">
            <Sparkles size={13} className="text-[#d4a31a]" />
            <span>Nossa Estrutura & Liberdade</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a3240] tracking-tight leading-tight">
            Instalações preparadas para o seu descanso e aventura
          </h2>
          <p className="mt-4 text-base md:text-lg text-[#5e6470] leading-relaxed max-w-2xl mx-auto">
            Ambientes arejados com brisa natural, Wi-Fi de alta velocidade e cozinha equipada para você cozinhar no local com total autonomia.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main Visual Carousel Card (Spans 7 columns on desktop) */}
          <div className="md:col-span-7 bg-white rounded-2xl md:rounded-3xl p-5 md:p-7 border border-[#606e88]/10 shadow-lg shadow-slate-200/50 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-[#004ca3] tracking-wider uppercase">Galeria de Ambientes</span>
                <h3 className="text-xl md:text-2xl font-bold text-[#2a3240] mt-0.5">Espaços de Convivência & Lazer</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">Fotos Reais</span>
            </div>
            
            <div className="rounded-xl overflow-hidden shadow-inner my-2">
              <MediaCarousel items={images as any} />
            </div>

            <p className="text-sm text-[#5e6470] mt-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Áreas abertas com brisa constante e espaço aconchegante para relaxar.
            </p>
          </div>

          {/* Right Column (5 cols) -> 2 Stacked Feature Cards */}
          <div className="md:col-span-5 flex flex-col gap-6">
            
            {/* 1. Cozinha Compartilhada para Hóspedes */}
            <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-7 border border-[#606e88]/10 shadow-lg shadow-slate-200/50 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-[#d4a31a] flex items-center justify-center border border-amber-100 shadow-xs">
                    <ChefHat size={22} />
                  </div>
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    Cozinhe no Local
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#2a3240] mb-2">Cozinha dos Hóspedes</h3>
                <p className="text-xs sm:text-sm text-[#5e6470] leading-relaxed">
                  Espaço completo com fogão, geladeira, micro-ondas e utensílios. Ideal para preparar lanches rápidos ou o jantar pós-praia com economia.
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#004ca3]">
                <span className="flex items-center gap-1.5">
                  <Utensils size={14} /> Total Autonomia
                </span>
                <span className="text-slate-400">•</span>
                <span className="flex items-center gap-1.5">
                  <Compass size={14} /> Amigo do Mochileiro
                </span>
              </div>
            </div>

            {/* 2. Wi-Fi Grátis & Segurança */}
            <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-7 border border-[#606e88]/10 shadow-lg shadow-slate-200/50 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#004ca3] flex items-center justify-center border border-blue-100 shadow-xs">
                    <Wifi size={22} />
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    100% Gratuito
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#2a3240] mb-2">Wi-Fi & Conectividade</h3>
                <p className="text-xs sm:text-sm text-[#5e6470] leading-relaxed">
                  Internet liberada em todos os quartos e áreas compartilhadas para planejar seus passeios, trabalhar ou curtir suas redes.
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#004ca3]">
                <span className="flex items-center gap-1.5">
                  <Shield size={14} /> Ambiente Seguro
                </span>
                <span className="text-slate-400">•</span>
                <span className="flex items-center gap-1.5">
                  <Waves size={14} /> 750m da Praia
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
