export default function Social() {
  return (
    <section className="py-16 px-6 bg-viking-black text-white text-center">
      <h2 className="font-heading text-3xl font-bold text-viking-gold mb-4">Siga-nos no Instagram</h2>
      <p className="font-body text-lg mb-8 max-w-lg mx-auto">
        Acompanhe nosso dia a dia, dicas da Praia do Francês e bastidores da pousada. Não perca nossas novidades!
      </p>
      <video 
        src="https://res.cloudinary.com/dky9oxhzt/video/upload/v1784668971/WhatsApp_Video_2026-07-21_at_6.22.12_PM_j9calx.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="mx-auto rounded-lg shadow-lg w-full max-w-lg mb-8"
      />
      <a 
        href="https://www.instagram.com/estreladofrancess" 
        target="_blank"
        className="inline-block bg-viking-gold text-white font-bold py-3 px-8 rounded-full hover:bg-viking-blue transition"
      >
        Seguir @estreladofrances
      </a>
    </section>
  );
}
