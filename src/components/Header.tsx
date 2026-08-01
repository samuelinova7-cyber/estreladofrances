import React from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-heading text-xl font-bold text-viking-blue flex items-center gap-2">
          <img src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1783204618/WhatsApp_Image_2026-06-02_at_5.04.19_PM_1_uwli8b.jpg" alt="Logo" className="w-10 h-10 rounded-full" />
          Estrela do Francês
        </div>
        <div className="hidden md:flex space-x-6 font-body text-viking-dark">
          <a href="#inicio" className="hover:text-viking-gold">Início</a>
          <a href="#estrutura" className="hover:text-viking-gold">Estrutura</a>
          <a href="#quartos" className="hover:text-viking-gold">Acomodações</a>
          <a href="#contato" className="hover:text-viking-gold">Contato</a>
        </div>
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>
      {isOpen && (
        <div className="md:hidden bg-white p-6 border-t font-body">
          <a href="#inicio" className="block py-2">Início</a>
          <a href="#estrutura" className="block py-2">Estrutura</a>
          <a href="#quartos" className="block py-2">Acomodações</a>
          <a href="#contato" className="block py-2">Contato</a>
        </div>
      )}
    </header>
  );
}
