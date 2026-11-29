import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_ASSETS, WHATSAPP_URL } from '../data/brand';
import { GoldDiamondMandala } from './GoldMotifs';
import { SmartImage } from './SmartImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="px-4 sm:px-6 lg:px-8 pt-4 pb-5 max-w-[1340px] mx-auto"
    >
      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#181818] border border-white/10 min-h-[590px] sm:min-h-[650px] lg:min-h-[690px] flex flex-col justify-between">
        {/* Background Portrait with High-Fashion Contrast & Directional Scrim */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 lg:left-[26%] h-full">
            <SmartImage
              src={BRAND_ASSETS.heroPortrait}
              alt="Profissional da Grillz Infinity usando camiseta preta, boné vermelho, correntes douradas e grillz no sorriso"
              loading="eager"
              className="w-full h-full object-cover object-[center_18%] sm:object-[center_20%] brightness-[0.9] contrast-[1.08] saturate-[0.96]"
              fallbackLabel="Grillz Infinity"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/75 to-[#141414]/25 lg:bg-gradient-to-r lg:from-[#141414] lg:via-[#141414]/82 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 editorial-grain opacity-60 pointer-events-none"
          />
        </div>

        {/* Top Row: Floating Reference-Inspired Two-Tone Card + Index */}
        <div className="relative z-10 flex items-start justify-end gap-6 p-6 sm:p-10 lg:p-12">
          {/* Two-Tone Editorial Spotlight Card (Desktop) */}
          <div className="hidden lg:flex flex-col w-[224px] rounded-[22px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.6)] border border-white/15">
            <div className="bg-[#181818]/92 backdrop-blur-md p-3.5">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#222] mb-3">
                <SmartImage
                  src="/assets/aistudio/image_0cc8ed32.png"
                  alt="Peça artesanal no molde odontológico"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="font-display font-bold text-xs tracking-wide uppercase text-[#F5F5F5]">
                    Sob Medida
                  </p>
                  <p className="text-[11px] text-[#A5A5A5] mt-0.5 leading-snug">
                    Do molde ao sorriso
                  </p>
                </div>
                <a
                  href="#trabalhos"
                  aria-label="Ver trabalhos desenvolvidos"
                  className="w-8 h-8 rounded-full border border-white/25 text-[#F5F5F5] hover:border-[#E5C36B] hover:text-[#E5C36B] flex items-center justify-center shrink-0 transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#E5C36B] hover:bg-[#F2D58A] text-[#141414] p-3.5 flex items-end justify-between gap-2 transition-colors"
            >
              <p className="text-[11px] font-medium leading-snug">
                Atendimento exclusivo em Icaraí, Niterói.
              </p>
              <span className="w-7 h-7 rounded-full border border-[#141414]/35 flex items-center justify-center shrink-0 group-hover:bg-[#141414] group-hover:text-[#E5C36B] transition-colors">
                <Plus className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          {/* Vertical Editorial Indicator */}
          <div className="hidden lg:flex flex-col items-center gap-3 pt-2 text-[11px] font-medium tabular-nums text-[#A5A5A5]">
            <span className="text-[#E5C36B]">01</span>
            <div className="w-[1px] h-20 bg-gradient-to-b from-[#E5C36B] via-white/30 to-white/10" />
            <span>03</span>
          </div>
        </div>

        {/* Bottom Content: Bold Syne Display & Linked Dual CTAs */}
        <div className="relative z-10 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8 p-6 sm:p-10 lg:p-14 pt-40 sm:pt-48 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-7 rounded-full border border-[#E5C36B]/40 bg-[#141414]/70 flex items-center justify-center shrink-0">
                <GoldDiamondMandala className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#E5C36B]">
                GRILLZ &amp; CUSTOM JEWELRY
              </span>
            </div>

            <h1 className="font-display font-extrabold text-[clamp(2.35rem,5.4vw,4.6rem)] leading-[0.98] tracking-tight text-[#F5F5F5] text-balance">
              Seu sorriso.
              <br />
              Sua identidade.
              <br />
              <span className="text-[#E5C36B]">Sua joia.</span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-[#D4D4D4] max-w-lg leading-relaxed">
              Grillz artesanais feitos sob medida para transformar seu sorriso em
              uma expressão única de personalidade e estilo.
            </p>

            {/* Reference-Inspired Linked Action Group */}
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0">
              <a
                href="#trabalhos"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#F5F5F5] hover:bg-white text-[#141414] text-xs font-bold tracking-wider transition-colors whitespace-nowrap"
              >
                CONHECER OS TRABALHOS
              </a>

              <span
                aria-hidden="true"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 -mx-2 z-10 rounded-full bg-[#141414] border border-white/25 text-[#F5F5F5]"
              >
                <Plus className="w-3.5 h-3.5" />
              </span>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E5C36B] hover:bg-[#F2D58A] text-[#141414] text-xs font-bold tracking-wider transition-colors whitespace-nowrap"
              >
                <span>AGENDAR PELO WHATSAPP</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Bottom-Right Anchor Navigation Arrows (Reference Detail) */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href="#apresentacao"
              aria-label="Ir para apresentação da marca"
              className="w-10 h-10 rounded-full border border-white/20 text-[#A5A5A5] hover:text-[#F5F5F5] hover:border-white/40 flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </a>
            <a
              href="#trabalhos"
              aria-label="Explorar galeria de trabalhos"
              className="w-10 h-10 rounded-full border border-[#E5C36B]/50 text-[#E5C36B] hover:bg-[#E5C36B] hover:text-[#141414] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
