export default function Guide() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="container mx-auto max-w-4xl border border-viking-slate p-8 rounded-lg">
        <h2 className="font-heading text-3xl font-bold text-viking-blue mb-2 text-center">GUIA DO HÓSPEDE</h2>
        <p className="font-body text-viking-dark mb-8 text-center">Regras simples para uma boa convivência</p>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-4">
            <h3 className="font-heading font-bold text-lg mb-2">Check-in</h3>
            <p className="font-body text-viking-dark">14h</p>
          </div>
          <div className="p-4">
            <h3 className="font-heading font-bold text-lg mb-2">Check-out</h3>
            <p className="font-body text-viking-dark">12h</p>
          </div>
          <div className="p-4">
            <h3 className="font-heading font-bold text-lg mb-2">Café da Manhã</h3>
            <p className="font-body text-viking-dark">07:30 às 09:30</p>
          </div>
        </div>
      </div>
    </section>
  );
}
