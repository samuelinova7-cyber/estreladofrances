import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20reservar."
      target="_blank"
      className="fixed bottom-6 right-6 z-[60] flex items-center gap-3"
    >
      <div className="bg-white px-4 py-2 rounded-full shadow-lg text-viking-dark font-medium border border-viking-gold">
        Vamos fazer uma reserva
      </div>
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="bg-[#25D366] p-4 rounded-full shadow-xl text-white"
      >
        <MessageCircle size={28} />
      </motion.div>
    </a>
  );
}
