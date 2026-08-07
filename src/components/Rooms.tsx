import MediaCarousel from './MediaCarousel';

const rooms = [
  {
    title: "Quarto de Casal",
    price: "R$ 140,00",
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
    price: "R$ 80,00",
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
    <section id="quartos" className="bg-white py-16 px-6">
      <div className="container mx-auto text-center">
        <h2 className="font-heading text-3xl font-bold text-viking-blue mb-4">Nossas Acomodações</h2>
        <p className="font-body text-viking-dark mb-8 max-w-2xl mx-auto">
          Escolha a melhor opção para sua viagem. Dispomos de quartos equipados para garantir seu descanso após aproveitar as maravilhas da nossa praia.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {rooms.map(room => (
            <div key={room.title} className="p-6 border rounded-lg shadow-sm bg-viking-slate">
              <h3 className="font-heading text-2xl font-bold mb-2">{room.title}</h3>
              <p className="font-body text-xl font-semibold text-viking-gold mb-6">{room.price}</p>
              <div className="mb-6">
                <MediaCarousel items={room.media as any} />
              </div>
              <a 
                href={`https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20reservar%20o%20${room.title}`}
                target="_blank"
                className="inline-block bg-viking-blue text-white font-bold py-2 px-6 rounded-full hover:bg-viking-gold transition"
              >
                Reservar pelo WhatsApp
              </a>
            </div>
          ))}
        </div>
        <p className="mt-8 font-body text-viking-dark">Café da manhã regional disponível por R$ 20,00 por pessoa.</p>
      </div>
    </section>
  );
}
