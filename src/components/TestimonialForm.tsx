import React, { useState } from 'react';
import { Star, MessageCircle, Send, Sparkles, CheckCircle2, MessageSquareHeart, User, MapPin, BedDouble } from 'lucide-react';

export default function TestimonialForm() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [room, setRoom] = useState('Quarto de Casal');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const starsStr = '⭐'.repeat(rating);
    const whatsappText = `🌟 *NOVO DEPOIMENTO - ESTRELA DO FRANCÊS* 🌟\n\n` +
      `👤 *Hóspede:* ${name.trim()}\n` +
      (city.trim() ? `📍 *Origem:* ${city.trim()}\n` : '') +
      `🛏️ *Acomodação:* ${room}\n` +
      `⭐ *Avaliação:* ${starsStr} (${rating}/5)\n\n` +
      `💬 *Depoimento:* \n"${message.trim()}"\n\n` +
      `_Enviado pelo site oficial da Pousada Estrela do Francês_`;

    const encoded = encodeURIComponent(whatsappText);
    const whatsappUrl = `https://wa.me/5544999274647?text=${encoded}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
  };

  return (
    <section id="deixar-depoimento" className="px-3 md:px-5 lg:px-6 py-4 md:py-6 bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto rounded-3xl md:rounded-[2.5rem] bg-[#f7f7f5] p-6 sm:p-10 md:p-14 border border-white shadow-xl shadow-stone-300/40">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#5f6470] text-xs font-semibold uppercase tracking-widest border border-slate-200/80 mb-3 shadow-xs">
            <MessageSquareHeart size={13} className="text-[#d4a31a]" />
            <span>Sua Opinião Faz Toda a Diferença</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a3240] tracking-tight leading-tight">
            Deixe o Seu Depoimento
          </h2>
          
          <p className="mt-3 text-base md:text-lg text-[#5e6470] max-w-2xl mx-auto leading-relaxed">
            Esteve conosco na Praia do Francês? Compartilhe como foi a sua experiência! Sua mensagem será enviada diretamente para nossa equipe no WhatsApp.
          </p>
        </div>

        {/* 2-Column Form & Live Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left: Interactive Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#606e88]/10 shadow-lg shadow-slate-200/50">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Star Rating Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Como foi a sua experiência? (Nota de 1 a 5)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 text-slate-300 hover:scale-115 transition-all focus:outline-none"
                      aria-label={`Avaliar com ${star} estrelas`}
                    >
                      <Star
                        size={28}
                        className={`transition-colors ${
                          (hoverRating || rating) >= star
                            ? 'fill-[#d4a31a] text-[#d4a31a]'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-bold text-sm text-[#2a3240]">
                    {rating === 5 ? 'Excelente (5 estrelas)' : `${rating} estrelas`}
                  </span>
                </div>
              </div>

              {/* Name & Origin Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="depoimento-nome" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Seu Nome *
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="depoimento-nome"
                      type="text"
                      required
                      placeholder="Ex: Maria Silva"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-[#2a3240] focus:bg-white focus:border-[#004ca3] focus:ring-2 focus:ring-[#004ca3]/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="depoimento-cidade" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Cidade / Estado
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="depoimento-cidade"
                      type="text"
                      placeholder="Ex: São Paulo, SP"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-[#2a3240] focus:bg-white focus:border-[#004ca3] focus:ring-2 focus:ring-[#004ca3]/20 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Room Selection */}
              <div>
                <label htmlFor="depoimento-quarto" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Acomodação em que se hospedou
                </label>
                <div className="relative">
                  <BedDouble size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    id="depoimento-quarto"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-[#2a3240] focus:bg-white focus:border-[#004ca3] focus:ring-2 focus:ring-[#004ca3]/20 outline-none transition-all"
                  >
                    <option value="Quarto de Casal">Quarto de Casal</option>
                    <option value="Quarto Único">Quarto Único</option>
                    <option value="Hostel / Compartilhado">Hostel / Compartilhado</option>
                    <option value="Estadia em Família/Amigos">Estadia em Família/Amigos</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="depoimento-mensagem" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Seu Depoimento / Mensagem *
                </label>
                <textarea
                  id="depoimento-mensagem"
                  required
                  rows={4}
                  placeholder="Conte como foi sua estadia, o atendimento, a localização ou o que mais gostou na Estrela do Francês..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-[#2a3240] focus:bg-white focus:border-[#004ca3] focus:ring-2 focus:ring-[#004ca3]/20 outline-none transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm md:text-base shadow-lg shadow-emerald-600/20 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer hover:-translate-y-0.5"
              >
                <MessageCircle size={20} className="fill-white" />
                <span>Enviar Depoimento pelo WhatsApp</span>
                <Send size={16} />
              </button>

              {isSubmitted && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  <span>Seu WhatsApp foi aberto com o depoimento formatado! Muito obrigado pelo carinho.</span>
                </div>
              )}

            </form>
          </div>

          {/* Right: Live Preview Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-gradient-to-br from-[#1a1f2c] to-[#253248] text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/10">
                    <Sparkles size={12} />
                    <span>Prévia do Seu Depoimento</span>
                  </span>
                  <span className="text-[11px] text-slate-300">{room}</span>
                </div>

                {/* Stars Preview */}
                <div className="flex gap-1 mb-3">
                  {[...Array(rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#d4a31a] text-[#d4a31a]" />
                  ))}
                </div>

                {/* Text preview */}
                <blockquote className="text-sm sm:text-base italic text-stone-200 leading-relaxed min-h-[70px] mb-6 font-normal">
                  "{message.trim() || 'Sua mensagem aparecerá aqui em tempo real enquanto você digita...'}"
                </blockquote>

                {/* Author Preview */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-white">
                      {name.trim() || 'Nome do Hóspede'}
                    </div>
                    <div className="text-xs text-slate-400">
                      {city.trim() || 'Praia do Francês, AL'}
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <MessageCircle size={16} />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Google Review Callout */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-[#2a3240]">Quer avaliar também no Google?</h4>
                <p className="text-[11px] text-slate-500">Ajude outros viajantes a nos encontrar</p>
              </div>
              <a
                href="https://g.page/r/CXRfX4p6vMzCEAE/review"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-amber-50 hover:bg-amber-100 text-[#b88c12] text-xs font-bold border border-amber-200 shrink-0 transition-colors"
              >
                Abrir Google
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
