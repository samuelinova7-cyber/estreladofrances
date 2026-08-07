export default function Footer() {
  return (
    <footer id="contato" className="bg-viking-black text-white py-12 px-6">
      <div className="container mx-auto grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-heading text-xl font-bold mb-4">Contato</h3>
          <p className="font-body">WhatsApp: (44) 9 9927-4647</p>
          <a href="https://g.page/r/CXRfX4p6vMzCEAE/review" className="block text-viking-gold mt-2">Avalie-nos no Google</a>
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold mb-4">Localização</h3>
          <p className="font-body">Loteamento Sonho Verde do Francês, quadra E, Sítio Campo. Marechal Deodoro – AL.</p>
          <p className="font-body mt-2">Check-in: 14h | Check-out: 12h</p>
        </div>
      </div>
    </footer>
  );
}
