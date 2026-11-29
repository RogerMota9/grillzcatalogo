import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/brand';

export function LocationAndContact() {
  return (
    <section
      id="contato"
      className="px-4 sm:px-6 lg:px-8 py-10 sm:py-16 max-w-[1340px] mx-auto"
    >
      {/* Discreet Hairline Location Bar */}
      <div className="border-t border-b border-white/10 py-6 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <MapPin className="w-4 h-4 text-[#E5C36B] shrink-0" />
          <p className="text-sm text-[#F5F5F5]">
            <strong className="font-display tracking-wider uppercase mr-2">
              GRILLZ INFINITY
            </strong>
            <span className="text-[#A5A5A5]">Icaraí, Niterói — RJ, Brasil.</span>
          </p>
        </div>

        <span className="text-xs uppercase tracking-[0.18em] text-[#E5C36B]">
          Atendimento Exclusivo
        </span>
      </div>

      {/* Editorial Conversion Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-7">
          <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#E5C36B]">
            Contato &amp; Agendamento
          </span>
          <h2 className="mt-3 font-display font-extrabold text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[0.98] tracking-tight text-[#F5F5F5] text-balance">
            Seu próximo Grillz começa{' '}
            <span className="text-[#E5C36B]">aqui.</span>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#A5A5A5] max-w-lg leading-relaxed">
            Entre em contato, conheça as possibilidades e reserve seu horário.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3.5">
          {/* WhatsApp Conversion Link */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[24px] bg-[#E5C36B] hover:bg-[#F2D58A] text-[#141414] p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="w-11 h-11 rounded-full bg-[#141414] text-[#E5C36B] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#141414]/75">
                  CONVERSAR PELO WHATSAPP
                </p>
                <p className="font-display font-bold text-lg sm:text-xl tabular-nums truncate">
                  {WHATSAPP_DISPLAY}
                </p>
              </div>
            </div>
            <span className="w-10 h-10 rounded-full border border-[#141414]/25 group-hover:bg-[#141414] group-hover:text-[#E5C36B] flex items-center justify-center shrink-0 transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>

          {/* Instagram Conversion Link */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[24px] bg-[#1D1D1D] hover:bg-[#242424] border border-white/10 hover:border-[#E5C36B]/50 text-[#F5F5F5] p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 text-[#E5C36B] flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5C36B]">
                  ACOMPANHAR NO INSTAGRAM
                </p>
                <p className="font-display font-bold text-lg sm:text-xl truncate">
                  {INSTAGRAM_HANDLE}
                </p>
              </div>
            </div>
            <span className="w-10 h-10 rounded-full border border-white/15 group-hover:border-[#E5C36B] group-hover:text-[#E5C36B] flex items-center justify-center shrink-0 transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
