import React from 'react';
import MediaCarousel from './MediaCarousel';
import { ArrowUpRight, Fan, Tv, Wifi, Sparkles, Bed, Bath, Users } from 'lucide-react';

const rooms = [
  {
    title: "Quarto de Casal",
    subtitle: "Privacidade, aconchego e conforto para 2 pessoas",
    price: "R$ 140,00",
    period: "por diária",
    features: [
      { icon: Fan, label: "Ventilador" },
      { icon: Bath, label: "Banheiro Privativo" },
      { icon: Wifi, label: "Wi-Fi Grátis" },
      { icon: Users, label: "Até 2 Hóspedes" },
    ],
    media: [
      { url: "https://res.cloudinary.com/dky9oxhzt/video/upload/v1784663490/WhatsApp_Video_2026-07-19_at_6.01.06_PM_sxcnkd.mp4", type: "video" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663480/WhatsApp_Image_2026-07-19_at_6.01.14_PM_gau0eh.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663479/WhatsApp_Image_2026-07-19_at_6.01.16_PM_i2fv0z.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663479/WhatsApp_Image_2026-07-19_at_6.01.19_PM_2_umbtoa.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663479/WhatsApp_Image_2026-07-19_at_6.01.19_PM_vaksrz.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663479/WhatsApp_Image_2026-07-19_at_6.01.19_PM_1_kpnhi1.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663478/WhatsApp_Image_2026-07-19_at_6.02.11_PM_mgwmy3.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663478/WhatsApp_Image_2026-07-19_at_6.02.11_PM_1_zycgwu.jpg", type: "image" },
    ]
  },
  {
    title: "Quarto Único",
    subtitle: "Praticidade, silêncio e melhor custo-benefício individual",
    price: "R$ 80,00",
    period: "por diária",
    features: [
      { icon: Fan, label: "Ventilador" },
      { icon: Bed, label: "Cama Confortável" },
      { icon: Wifi, label: "Wi-Fi Grátis" },
      { icon: Users, label: "1 Hóspede" },
    ],
    media: [
      { url: "https://res.cloudinary.com/dky9oxhzt/video/upload/v1784663490/WhatsApp_Video_2026-07-19_at_6.02.04_PM_ahdpre.mp4", type: "video" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663480/WhatsApp_Image_2026-07-19_at_6.00.57_PM_j3eh9p.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663479/WhatsApp_Image_2026-07-19_at_6.02.10_PM_u2rdaf.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663478/WhatsApp_Image_2026-07-19_at_6.02.12_PM_br2npm.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663478/WhatsApp_Image_2026-07-19_at_6.02.12_PM_1_q7ytbc.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663478/WhatsApp_Image_2026-07-19_at_6.02.11_PM_mgwmy3.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663478/WhatsApp_Image_2026-07-19_at_6.02.14_PM_1_elkw3d.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663478/WhatsApp_Image_2026-07-19_at_6.02.14_PM_zasji6.jpg", type: "image" },
      { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784663478/WhatsApp_Image_2026-07-19_at_6.02.11_PM_1_zycgwu.jpg", type: "image" },
    ]
  }
];

export default function Rooms() {
  return (
    <section id="quartos" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#f7f7f5] p-6 sm:p-10 md:p-14 border border-white shadow-xl shadow-stone-300/40">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#5f6470] text-xs font-semibold uppercase tracking-widest border border-slate-200/80 mb-3 shadow-xs">
            <Sparkles size={13} className="text-[#d4a31a]" />
            <span>Suas Noites de Descanso</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a3240] tracking-tight leading-tight">
            Nossas Acomodações
          </h2>
          <p className="mt-4 text-base md:text-lg text-[#5e6470] max-w-2xl mx-auto leading-relaxed">
            Escolha a melhor opção para sua viagem. Dispomos de quartos equipados para garantir seu descanso após aproveitar as maravilhas da nossa praia.
          </p>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {rooms.map((room) => (
            <div 
              key={room.title}
              className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 border border-[#606e88]/10 shadow-lg shadow-slate-200/50 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div>
                {/* Media Carousel */}
                <div className="rounded-2xl overflow-hidden mb-6 shadow-sm">
                  <MediaCarousel items={room.media as any} />
                </div>

                {/* Header & Price */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-[#2a3240]">{room.title}</h3>
                    <p className="text-xs md:text-sm text-slate-500 mt-1">{room.subtitle}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-2xl md:text-3xl font-extrabold text-[#d4a31a] leading-none">
                      {room.price}
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">{room.period}</span>
                  </div>
                </div>

                {/* Features Pills */}
                <div className="grid grid-cols-2 gap-2 my-5">
                  {room.features.map((feat, idx) => {
                    const Icon = feat.icon;
                    return (
                      <div key={idx} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 text-slate-600 text-xs font-medium border border-slate-100">
                        <Icon size={15} className="text-[#004ca3]" />
                        <span>{feat.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Button */}
              <a 
                href={`https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20reservar%20o%20${encodeURIComponent(room.title)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#004ca3] hover:bg-[#1e325a] text-white font-bold text-sm shadow-md transition-all duration-200 hover:shadow-lg"
              >
                <span>Reservar pelo WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          ))}
        </div>

        {/* Notice bottom */}
        <div className="mt-10 max-w-xl mx-auto p-4 rounded-2xl bg-amber-50/80 border border-amber-200/60 text-center text-xs md:text-sm text-amber-900 font-medium shadow-xs">
          ☕ Café da manhã regional disponível por apenas <strong>R$ 20,00</strong> por pessoa.
        </div>

      </div>
    </section>
  );
}
