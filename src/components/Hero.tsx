export default function Hero() {
  return (
    <section id="inicio" className="relative h-[80vh] flex items-center justify-center text-center p-6 overflow-hidden">
      <video 
        src="https://res.cloudinary.com/dky9oxhzt/video/upload/v1785611861/WhatsApp_Video_2026-08-01_at_4.16.57_PM_mepmbm.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-white">
        <h1 className="font-heading text-5xl md:text-6xl font-bold mb-4">Bem-vindo à Pousada Estrela do Francês</h1>
        <p className="font-body text-xl mb-8">O seu refúgio de tranquilidade e conforto.</p>
        <a 
          href="https://wa.me/5544999274647?text=Olá!%20Como%20faço%20para%20me%20hospedar%20na%20pousada%3F" 
          target="_blank"
          className="inline-block bg-viking-gold text-white font-bold py-3 px-8 rounded-full hover:bg-viking-blue transition"
        >
          Reserve agora pelo WhatsApp
        </a>
      </div>
    </section>
  );
}
