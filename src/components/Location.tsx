import React from 'react';
import { MapPin, Navigation, Compass, ExternalLink, ArrowUpRight, Plane, Building2, Footprints } from 'lucide-react';

export default function Location() {
  return (
    <section id="localizacao" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#f7f7f5] p-6 sm:p-10 md:p-14 border border-white shadow-xl shadow-stone-300/40">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Info (6 cols) */}
          <div className="lg:col-span-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#5f6470] text-xs font-semibold uppercase tracking-widest border border-slate-200/80 mb-4 shadow-xs">
              <Compass size={13} className="text-[#004ca3]" />
              <span>Onde Estamos</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a3240] tracking-tight leading-tight mb-4">
              LOCALIZAÇÃO ESTRATÉGICA
            </h2>

            <p className="text-base text-[#5e6470] leading-relaxed mb-6">
              <strong>Endereço:</strong> Loteamento Sonho Verde do Francês, quadra E, Sítio Campo (Referência: Esquina do Ponto Frio), Marechal Deodoro – AL, Brasil
            </p>

            {/* Distance Badges */}
            <div className="space-y-3 mb-6">
              
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/70 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-blue-100/80 text-[#004ca3] flex items-center justify-center shrink-0">
                  <Footprints size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#2a3240]">750 metros da praia</div>
                  <div className="text-xs text-slate-500">Apenas 10 minutos de caminhada tranquila</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/70 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-[#d4a31a] flex items-center justify-center shrink-0">
                  <Building2 size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#2a3240]">20 km do centro de Maceió</div>
                  <div className="text-xs text-slate-500">Acesso rápido e fácil pela rodovia duplicada</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/70 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-emerald-700 flex items-center justify-center shrink-0">
                  <Plane size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#2a3240]">40 km do Aeroporto Zumbi dos Palmares</div>
                  <div className="text-xs text-slate-500">Translados e corridas por aplicativo convenientes</div>
                </div>
              </div>

            </div>

            <p className="text-sm md:text-base text-[#5e6470] mb-8 leading-relaxed">
              Bairro tranquilo com acesso fácil a pé a restaurantes, mercados, padarias e o centrinho vibrante e charmoso do Francês.
            </p>

            <a 
              href="https://maps.app.goo.gl/NBvw2Lnw9wrBBLrN7?g_st=ic" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#004ca3] hover:bg-[#1e325a] text-white font-bold text-sm md:text-base shadow-xl shadow-blue-900/15 hover:-translate-y-0.5 transition-all duration-200"
            >
              <Navigation size={18} />
              <span>Como chegar</span>
              <ArrowUpRight size={16} />
            </a>

          </div>

          {/* Right Map Image (6 cols) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border-2 border-white shadow-2xl group bg-slate-200">
              <a 
                href="https://share.google/SG1V0P0nNjafehMCs" 
                target="_blank" 
                rel="noreferrer"
                className="block relative overflow-hidden"
              >
                <img 
                  src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1783644078/Captura_de_tela_2026-07-09_214014_moqbjt.png" 
                  alt="Mapa da Pousada Estrela do Francês" 
                  className="w-full h-auto object-cover rounded-2xl md:rounded-3xl transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Floating pill over map */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <div className="px-5 py-2.5 rounded-full bg-white/90 text-[#1e325a] font-bold text-xs md:text-sm shadow-xl flex items-center gap-2 backdrop-blur-md transform group-hover:scale-110 transition-transform">
                    <MapPin size={16} className="text-red-500" />
                    <span>Ver no Google Maps</span>
                    <ExternalLink size={14} />
                  </div>
                </div>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
