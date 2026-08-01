import MediaCarousel from './MediaCarousel';

const images = [
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667977/WhatsApp_Image_2026-07-21_at_5.59.51_PM_gjpsry.jpg", type: "image" },
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667977/WhatsApp_Image_2026-07-21_at_5.59.51_PM_1_gfqej0.jpg", type: "image" },
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667966/WhatsApp_Image_2026-07-21_at_5.59.52_PM_cnqupc.jpg", type: "image" },
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667965/WhatsApp_Image_2026-07-21_at_5.59.52_PM_1_vajo0w.jpg", type: "image" },
  { url: "https://res.cloudinary.com/dky9oxhzt/image/upload/v1784667965/WhatsApp_Image_2026-07-21_at_5.59.53_PM_gjylhw.jpg", type: "image" }
];

export default function Carousel() {
  return (
    <section id="estrutura" className="container mx-auto py-16 px-6">
      <h2 className="font-heading text-3xl font-bold text-viking-blue mb-4 text-center">Nossa Estrutura</h2>
      <p className="text-center font-body text-viking-dark mb-8 max-w-2xl mx-auto">
        Conheça nossas instalações, preparadas para oferecer o máximo de conforto em um ambiente acolhedor e familiar durante sua estadia na Praia do Francês.
      </p>
      <MediaCarousel items={images as any} />
      <div className="mt-8 bg-viking-slate p-6 rounded-lg text-center">
        <h3 className="font-heading text-xl font-bold text-viking-blue mb-2">WI-FI GRÁTIS</h3>
        <p className="font-body text-viking-dark">Fique conectado em nossas áreas comuns. O acesso é liberado para todos os nossos hóspedes curtirem e compartilharem seus momentos!</p>
        <p className="text-sm text-viking-dark mt-2">* Disponível nas áreas compartilhadas</p>
      </div>
    </section>
  );
}
