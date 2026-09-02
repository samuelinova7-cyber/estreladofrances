import React from 'react';
import { Star, MessageCircle, MapPin, Clock, ArrowUpRight, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="px-3 md:px-5 lg:px-6 py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#1a1f2c] text-white p-8 sm:p-12 md:p-16 border border-white/10 shadow-2xl">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1783204618/WhatsApp_Image_2026-06-02_at_5.04.19_PM_1_uwli8b.jpg" 
                alt="Estrela do Francês Logo" 
                className="w-12 h-12 rounded-full object-cover border border-white/20" 
              />
              <div>
                <h3 className="font-bold text-lg text-white">Estrela do Francês</h3>
                <p className="text-xs text-amber-300 font-medium">Pousada & Hostel na Praia do Francês</p>
              </div>
            </div>
            
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              O equilíbrio perfeito entre o conforto e a hospitalidade alagoana. Venha viver dias inesquecíveis!
            </p>
          </div>

          {/* Contact & WhatsApp */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300">Atendimento & Reservas</h4>
            <div className="flex items-center gap-2 text-sm text-slate-200">
              <MessageCircle size={16} className="text-[#25D366]" />
              <span>WhatsApp: <strong>(44) 9 9927-4647</strong></span>
            </div>
            <a 
              href="https://g.page/r/CXRfX4p6vMzCEAE/review" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#d4a31a] hover:text-amber-200 transition-colors pt-2"
            >
              <Star size={14} className="fill-[#d4a31a]" />
              <span>Avalie-nos no Google (5 Estrelas)</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Location & Times */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300">Endereço & Horários</h4>
            <div className="flex items-start gap-2 text-sm text-slate-300">
              <MapPin size={16} className="shrink-0 mt-0.5 text-blue-400" />
              <span>Loteamento Sonho Verde do Francês, quadra E, Sítio Campo. Marechal Deodoro – AL.</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Clock size={16} className="text-amber-400" />
              <span>Check-in: 14h | Check-out: 12h</span>
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Pousada Estrela do Francês. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Feito com</span>
            <Heart size={13} className="text-rose-400 fill-rose-400" />
            <span>na Praia do Francês – AL</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
