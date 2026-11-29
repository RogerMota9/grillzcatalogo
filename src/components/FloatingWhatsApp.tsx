import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/brand';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp da Grillz Infinity"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#E5C36B] hover:bg-[#F2D58A] text-[#141414] font-semibold text-xs sm:text-sm shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-[#F2D58A]/60 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D58A]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
