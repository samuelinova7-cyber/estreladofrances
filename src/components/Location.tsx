export default function Location() {
  return (
    <section className="bg-viking-slate py-16 px-6">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-heading text-3xl font-bold text-viking-blue mb-4">LOCALIZAÇÃO ESTRATÉGICA</h2>
          <p className="font-body text-viking-dark mb-4">
            <strong>Endereço:</strong> Loteamento Sonho Verde do Francês, quadra E, Sítio Campo (Referência: Esquina do Ponto Frio), Marechal Deodoro – AL, Brasil
          </p>
          <div className="space-y-2 font-body text-viking-dark mb-6">
            <p>📍 750 metros da praia (10 min andando)</p>
            <p>📍 20 km do centro de Maceió</p>
            <p>📍 40 km do Aeroporto Zumbi dos Palmares</p>
          </div>
          <p className="font-body text-viking-dark mb-8">Bairro tranquilo com acesso fácil a pé a restaurantes, mercados e o centrinho vibrante do Francês.</p>
          <a 
            href="https://maps.app.goo.gl/NBvw2Lnw9wrBBLrN7?g_st=ic" 
            target="_blank"
            className="inline-block bg-viking-blue text-white font-bold py-3 px-8 rounded-full hover:bg-viking-gold transition"
          >
            Como chegar
          </a>
        </div>
        <a href="https://share.google/SG1V0P0nNjafehMCs" target="_blank">
          <img 
            src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1783644078/Captura_de_tela_2026-07-09_214014_moqbjt.png" 
            alt="Mapa" 
            className="rounded-lg shadow-lg"
          />
        </a>
      </div>
    </section>
  );
}
