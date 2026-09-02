import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Sparkles, MapPin, Star, ShieldCheck, Wifi } from 'lucide-react';

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="p-3 md:p-5 lg:p-6 bg-[#f0f0f0]">
      <section 
        id="inicio" 
        className="relative w-full max-w-[1536px] mx-auto min-h-[calc(100vh-1.5rem)] rounded-3xl md:rounded-[3rem] overflow-hidden isolate text-[#2d3442] flex flex-col justify-between shadow-2xl shadow-black/10"
      >
        {/* Background Video */}
        <video 
          src="https://res.cloudinary.com/dky9oxhzt/video/upload/v1785611861/WhatsApp_Video_2026-08-01_at_4.16.57_PM_mepmbm.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-[65%_center] lg:object-center -z-30 pointer-events-none"
        />

        {/* Multi-layered Soft Editorial Overlays */}
        <div className="absolute inset-0 -z-20 pointer-events-none bg-gradient-to-b from-[#f0f0f0]/30 via-black/35 to-black/65" />
        <div className="absolute inset-0 -z-20 pointer-events-none bg-[radial-gradient(ellipse_at_50%_25%,rgba(255,255,255,0.7)_0%,rgba(255,255,255,0.25)_45%,transparent_80%)]" />
        <div className="absolute inset-0 -z-20 pointer-events-none bg-gradient-to-r from-black/40 via-transparent to-black/20" />

        {/* Top Navigation */}
        <nav className="relative z-30 pt-4 md:pt-6 px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <img 
              src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1783204618/WhatsApp_Image_2026-06-02_at_5.04.19_PM_1_uwli8b.jpg" 
              alt="Estrela do Francês Logo" 
              className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover border-2 border-white/80 shadow-md transition-transform duration-300 group-hover:scale-105" 
            />
            <div className="flex flex-col text-left">
              <span className="font-bold text-base md:text-lg text-white drop-shadow-sm tracking-tight leading-tight">
                Estrela do Francês
              </span>
              <span className="text-[11px] text-white/80 font-medium tracking-wide">
                Pousada & Hostel
              </span>
            </div>
          </a>

          {/* Desktop Center Pill Navigation */}
          <div className="hidden lg:flex items-center gap-5 px-6 py-3 rounded-full glass-pill text-[#2d3442] shadow-lg shadow-black/5 text-sm font-medium">
            <a href="#sobre" className="hover:text-[#004ca3] transition-colors">Sobre</a>
            <a href="#estrutura" className="hover:text-[#004ca3] transition-colors">Estrutura</a>
            <a href="#quartos" className="hover:text-[#004ca3] transition-colors">Acomodações</a>
            <a href="#cafe" className="hover:text-[#004ca3] transition-colors">Café Regional</a>
            <a href="#avaliacoes" className="hover:text-[#004ca3] transition-colors">Avaliações</a>
            <a href="#deixar-depoimento" className="hover:text-[#004ca3] transition-colors">Depoimentos</a>
            <a href="#faq" className="hover:text-[#004ca3] transition-colors">FAQ</a>
            <a href="#localizacao" className="hover:text-[#004ca3] transition-colors">Localização</a>
          </div>

          {/* Nav CTA / Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a 
              href="https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva."
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 hover:bg-white text-[#1e325a] font-semibold text-xs md:text-sm border border-white/60 shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Reservar Estadia</span>
              <div className="w-5 h-5 rounded-full bg-[#d4a31a] text-white flex items-center justify-center">
                <ArrowUpRight size={13} />
              </div>
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full glass-pill text-white hover:text-white/90 transition-colors"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X size={20} className="text-zinc-800" /> : <Menu size={20} className="text-zinc-800" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden absolute top-20 left-4 right-4 z-40 p-6 rounded-2xl glass-card text-[#2d3442] shadow-2xl flex flex-col gap-4 border border-white/60"
            >
              <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold py-1 border-b border-black/5">Sobre</a>
              <a href="#estrutura" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold py-1 border-b border-black/5">Estrutura & Lazer</a>
              <a href="#quartos" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold py-1 border-b border-black/5">Acomodações</a>
              <a href="#cafe" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold py-1 border-b border-black/5">Café da Manhã Regional</a>
              <a href="#avaliacoes" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold py-1 border-b border-black/5">Avaliações Google</a>
              <a href="#deixar-depoimento" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold py-1 border-b border-black/5">Deixar Depoimento</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold py-1 border-b border-black/5">Perguntas Frequentes</a>
              <a href="#localizacao" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold py-1">Localização</a>
              
              <a 
                href="https://wa.me/5544999274647?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva."
                target="_blank"
                rel="noreferrer"
                className="mt-2 text-center py-3 rounded-full bg-[#004ca3] text-white font-bold text-sm shadow-md"
              >
                Fazer Reserva no WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Center Text */}
        <div className="relative z-20 my-auto py-12 md:py-16 px-6 max-w-4xl mx-auto text-center flex flex-col items-center">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-[#2a3240] text-xs md:text-sm font-semibold mb-6 shadow-sm border border-white/80"
          >
            <Sparkles size={14} className="text-[#d4a31a]" />
            <span>Praia do Francês • Alagoas</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#004ca3]" />
            <span className="text-slate-700">O Refúgio do Viajante Aventureiro</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-white text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-balance drop-shadow-md"
          >
            A sua constelação de momentos <span className="font-editorial italic font-normal text-amber-200">inesquecíveis</span>.
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-white/95 text-base sm:text-lg md:text-xl font-normal max-w-2xl leading-relaxed text-balance drop-shadow-sm"
          >
            Conforto acolhedor, quartos arejados com ventilador e liberdade para cozinhar no local. A base perfeita para quem busca aventura com o melhor custo-benefício.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a 
              href="https://wa.me/5544999274647?text=Olá!%20Como%20faço%20para%20me%20hospedar%20na%20pousada%3F" 
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-[#1e325a] font-bold text-sm md:text-base border border-white/80 shadow-xl shadow-black/15 hover:bg-amber-50 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Reserve agora pelo WhatsApp</span>
              <div className="w-6 h-6 rounded-full bg-[#d4a31a] text-white flex items-center justify-center">
                <ArrowUpRight size={16} />
              </div>
            </a>

            <a 
              href="#quartos"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full glass-pill text-white hover:text-white font-semibold text-sm md:text-base border border-white/40 shadow-lg hover:bg-white/30 transition-all duration-200"
            >
              <span>Ver Acomodações</span>
            </a>
          </motion.div>
        </div>

        {/* Hero Bottom Bar / Glass Metric Badges */}
        <div className="relative z-20 pb-6 px-4 md:px-8 flex flex-wrap items-center justify-between gap-4">
          
          {/* Metric 1 */}
          <div className="glass-pill px-4 py-2.5 rounded-2xl flex items-center gap-3 text-white border border-white/30">
            <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold">
              <Star size={18} className="fill-amber-400 text-amber-400" />
            </div>
            <div>
              <div className="text-base font-bold leading-tight">5.0 / 5.0</div>
              <div className="text-[11px] text-white/80 font-medium">Google Reviews</div>
            </div>
          </div>

          {/* Metric 2 */}
          <div className="glass-pill px-4 py-2.5 rounded-2xl flex items-center gap-3 text-white border border-white/30">
            <div className="w-9 h-9 rounded-xl bg-blue-400/20 text-blue-300 flex items-center justify-center font-bold">
              <MapPin size={18} />
            </div>
            <div>
              <div className="text-base font-bold leading-tight">750 metros</div>
              <div className="text-[11px] text-white/80 font-medium">10 min a pé da Praia</div>
            </div>
          </div>

          {/* Metric 3 */}
          <div className="hidden md:flex glass-pill px-4 py-2.5 rounded-2xl items-center gap-3 text-white border border-white/30">
            <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center font-bold">
              <Wifi size={18} />
            </div>
            <div>
              <div className="text-base font-bold leading-tight">Wi-Fi Grátis</div>
              <div className="text-[11px] text-white/80 font-medium">Áreas Sociais e Quartos</div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
