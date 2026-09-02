import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    q: "A pousada é indicada para aventureiros, mochileiros e surfistas?",
    r: "Com certeza! Nosso foco é exatamente ser o refúgio perfeito para quem busca aventura, praias, trilhas e surfe, sem abrir mão do conforto de uma boa cama, quartos arejados com ventilador e total segurança."
  },
  {
    q: "Tem opção de cozinhar no local? Como funciona a cozinha dos hóspedes?",
    r: "Sim! Temos uma cozinha compartilhada totalmente equipada com fogão, geladeira para hóspedes, micro-ondas, panelas, pratos e talheres. O uso é livre para todos os hóspedes prepararem suas refeições, café, lanches e jantar com total economia e autonomia."
  },
  {
    q: "A Estrela do Francês é uma pousada ou um hostel?",
    r: "Somos os dois! Temos uma estrutura híbrida que combina suítes privativas confortáveis (para quem quer sossego total) com quartos compartilhados e individuais (para quem busca a vibe conectada e o melhor custo-benefício). Você escolhe o estilo da sua estadia."
  },
  {
    q: "A localização é segura e perto das praias e atrações?",
    r: "Sim! Estamos localizados em uma das áreas mais nobres, tranquilas e valorizadas da Praia do Francês (Loteamento Sonho Verde), a cerca de 750 metros do mar, cercados por comércio, ótimos restaurantes e com fácil acesso a surf spots e piscinas naturais."
  },
  {
    q: "Como funcionam os horários de Check-in, Check-out e Café da Manhã?",
    r: "O check-in inicia às 14h e o check-out é até às 12h. O nosso café da manhã regional alagoano é servido fresquinho das 07:30 às 09:30 por R$ 20,00 por pessoa (opcional)."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#f7f7f5] p-6 sm:p-10 md:p-14 border border-white shadow-xl shadow-stone-300/40">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#5f6470] text-xs font-semibold uppercase tracking-widest border border-slate-200/80 mb-3 shadow-xs">
            <HelpCircle size={13} className="text-[#004ca3]" />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a3240] tracking-tight">
            Perguntas Frequentes (FAQ)
          </h2>
          <p className="mt-3 text-base md:text-lg text-[#5e6470]">
            Tudo o que você precisa saber para planejar sua estadia com tranquilidade
          </p>
        </div>

        {/* Accordion List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div 
                key={i}
                className="bg-white rounded-2xl md:rounded-3xl border border-[#606e88]/10 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full p-5 md:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-bold text-base md:text-lg text-[#2a3240]">
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${isOpen ? 'bg-[#004ca3] text-white rotate-180' : 'bg-slate-100 text-slate-600'}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 md:px-6 pb-6 pt-1 text-sm md:text-base text-[#5e6470] leading-relaxed border-t border-slate-100">
                        {faq.r}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
