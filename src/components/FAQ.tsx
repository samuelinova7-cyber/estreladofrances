export default function FAQ() {
  const faqs = [
    {
      q: "A Estrela do Francês é uma pousada ou um hostel?",
      r: "Somos os dois! Temos uma estrutura híbrida que separa perfeitamente a ala das suítes privativas (para quem quer sossego) da ala dos quartos compartilhados (para quem busca a vibe e o preço de hostel). Você escolhe como quer viver o Francês."
    },
    {
      q: "A localização é segura e movimentada?",
      r: "Sim! Estamos em uma das áreas mais nobres e movimentadas da Praia do Francês, cercados por comércio, ótimos restaurantes e iluminação, ideal para caminhar e curtir o bairro de dia ou de noite."
    },
    {
      q: "O que tem para fazer perto da hospedagem?",
      r: "Além da praia (famosa pelo surf e pelas piscinas naturais), você estará a poucos minutos de polos gastronômicos, lojas de surf, bares com música ao vivo e passeios turísticos locais."
    }
  ];

  return (
    <section className="bg-white py-16 px-6">
      <div className="container mx-auto max-w-3xl">
        <h2 className="font-heading text-3xl font-bold text-viking-blue mb-8 text-center">Perguntas Frequentes (FAQ)</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-viking-slate pb-6">
              <h3 className="font-heading font-bold text-lg text-viking-blue mb-2">Q: {faq.q}</h3>
              <p className="font-body text-viking-dark">R: {faq.r}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
