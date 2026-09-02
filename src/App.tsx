import React from 'react';
import Hero from './components/Hero';
import Carousel from './components/Carousel';
import Guide from './components/Guide';
import Rooms from './components/Rooms';
import Breakfast from './components/Breakfast';
import VideoCTA from './components/VideoCTA';
import About from './components/About';
import Reviews from './components/Reviews';
import TestimonialForm from './components/TestimonialForm';
import Social from './components/Social';
import Manifesto from './components/Manifesto';
import FAQ from './components/FAQ';
import Legacy from './components/Legacy';
import Location from './components/Location';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f0f0f0] text-[#5e6470] selection:bg-[#d4a31a]/20 selection:text-[#1e325a]">
      {/* 1. Rounded Video Hero with Glass Overlays & Navigation */}
      <Hero />

      {/* 2. Bento Structure & Wi-Fi Free Notice */}
      <Carousel />

      {/* 3. Guia do Hóspede (Horários, Check-in/out, Café) */}
      <Guide />

      {/* 4. Acomodações (Quarto Casal, Quarto Único, Galeria) */}
      <Rooms />

      {/* 5. Café da Manhã Regional da Praia do Francês */}
      <Breakfast />

      {/* 6. Video CTA Banner */}
      <VideoCTA />

      {/* 7. Sobre / A sua constelação */}
      <About />

      {/* 8. Avaliações Google com Rolagem Infinita & Botão 5 Estrelas */}
      <Reviews />

      {/* 9. Deixe o Seu Depoimento (Formulário interativo com envio para WhatsApp) */}
      <TestimonialForm />

      {/* 10. Instagram Showcase Video & Seguir */}
      <Social />

      {/* 11. Manifesto Strip */}
      <Manifesto />

      {/* 12. FAQ (Perguntas Frequentes) */}
      <FAQ />

      {/* 13. O Legado (História & Missão) */}
      <Legacy />

      {/* 14. Localização Estratégica (Distâncias & Como Chegar) */}
      <Location />

      {/* 15. Rodapé */}
      <Footer />

      {/* 16. Botão Flutuante de WhatsApp */}
      <WhatsAppButton />
    </div>
  );
}
