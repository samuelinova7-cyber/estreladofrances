import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Sparkles } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-[60] flex items-center gap-3 group"
    >
      <div className="hidden sm:flex items-center gap-1.5 bg-white px-4 py-2.5 rounded-full shadow-2xl text-[#1e325a] font-bold text-xs md:text-sm border border-amber-300/80 transition-all duration-200 group-hover:-translate-x-1">
        <Sparkles size={13} className="text-[#d4a31a]" />
        <span>Fazer uma reserva</span>
      </div>
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="bg-[#25D366] hover:bg-[#20ba59] p-4 rounded-full shadow-2xl text-white transition-transform group-hover:scale-110 flex items-center justify-center border-2 border-white/80"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.div>
    </a>
  );
}
