import { motion } from 'motion/react';

const reviews = [
  { name: "Regivana Dias", text: "Passei alguns dias em Maceió e me hospedei na pousada, lugar limpo e bem organizado, com excelente atendimento. Recomendo custo e benefício justo." },
  { name: "Wellita Farias", text: "Tive uma experiência maravilhosa! O quarto era extremamente limpo, confortável e bem tranquilo, A equipe foi super..." },
  { name: "Paulo Moreira", text: "Lugar simples e acolhedor, uma delícia, parabéns" },
  { name: "AIRTON JÚNIOR", text: "Atendimento muito especial, lugar simples porém aconchegante, tudo muito limpo e organizado. Recomendo principalmente pelo baixo custo, parabéns" },
  { name: "Jose Junior", text: "Local aconchegante e receptividade nota mil. Tranquilidade a beira-mar." },
  { name: "Juliana Padilha", text: "Lugar ótimo, muito acessível, limpo e charmoso! Voltaremos com certeza!" },
  { name: "Vanessa K. Lima", text: "Amei a receptividade. Local bastante aconchegante, excelente para quem procura um ambiente de tranquilo e próximo a praia. Voltarei com certeza." }
];

export default function Reviews() {
  return (
    <section className="bg-viking-slate py-16 overflow-hidden">
      <div className="container mx-auto text-center mb-12 px-6">
        <h2 className="font-heading text-3xl font-bold text-viking-blue mb-2">O QUE DIZEM NOSSOS CLIENTES</h2>
        <p className="font-body text-viking-dark mb-4">"A experiência real de quem já navegou por nossas águas."</p>
        <p className="text-viking-gold font-bold text-2xl mb-8">Pontuação: 5.0 / 5 (Google Reviews)</p>
        <a 
          href="https://g.page/r/CXRfX4p6vMzCEAE/review" 
          target="_blank"
          className="inline-block bg-viking-gold text-white font-bold py-3 px-8 rounded-full hover:bg-viking-blue transition"
        >
          Avaliar no Google com 5 Estrelas
        </a>
      </div>
      
      <motion.div 
        className="flex gap-6 cursor-grab"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        whileHover={{ animationPlayState: 'paused' }}
      >
        {[...reviews, ...reviews].map((r, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-sm min-w-[300px] w-[300px]">
            <p className="font-body text-viking-dark italic mb-4">"{r.text}"</p>
            <p className="font-heading font-bold text-viking-blue">- {r.name}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
