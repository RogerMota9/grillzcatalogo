import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS, CLIENT_AVATARS, WHATSAPP_URL } from '../data/brand';
import { GoldDiamondMandala, GoldInterlockingRings } from './GoldMotifs';
import { SmartImage } from './SmartImage';

const SHOWCASE_PIECES = [
  {
    id: 'arcada-gold',
    title: 'Arcada Superior 6 Dentes',
    subtitle: 'Peça desenvolvida sob medida sobre molde odontológico',
    src: BRAND_ASSETS.aboutMoldGold,
    alt: 'Grillz dourado de seis dentes apoiado sobre molde odontológico',
  },
  {
    id: 'arcada-silver',
    title: 'Arcada Prata Vazada',
    subtitle: 'Moldura vazada combinada com pontas fechadas',
    src: BRAND_ASSETS.aboutMoldSilver,
    alt: 'Peça de Grillz prata com detalhes vazados sobre molde odontológico',
  },
  {
    id: 'trio-gold',
    title: 'Trio Assimétrico',
    subtitle: 'Composição personalizada para o sorriso',
    src: BRAND_ASSETS.aboutMoldTrio,
    alt: 'Grillz dourado de três dentes com vazado sobre molde odontológico',
  },
];

export function AboutSection() {
  const [activeId, setActiveId] = useState(SHOWCASE_PIECES[0].id);
  const activePiece =
    SHOWCASE_PIECES.find((p) => p.id === activeId) ?? SHOWCASE_PIECES[0];
  const inactivePieces = SHOWCASE_PIECES.filter((p) => p.id !== activeId);

  return (
    <section
      id="sobre"
      className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-[1340px] mx-auto"
    >
      {/* Reference-Inspired Highlighted Headline */}
      <div className="mb-10 space-y-2">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <h2 className="font-display font-extrabold text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.05] tracking-tight text-[#F5F5F5]">
            Mais que uma joia.
          </h2>
          <span className="inline-flex items-center px-4 py-1.5 rounded-2xl bg-[#E5C36B] text-[#141414] font-display font-extrabold text-[clamp(1.6rem,3.6vw,2.75rem)] leading-none">
            Expressão
          </span>
          <span className="hidden sm:inline-flex w-11 h-11 rounded-full bg-[#E5C36B]/15 border border-[#E5C36B]/40 items-center justify-center">
            <GoldDiamondMandala className="w-6 h-6" />
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[#A5A5A5]">
          <GoldInterlockingRings className="w-28 sm:w-36 h-8 text-[#F5F5F5]/65 shrink-0" />
          <span className="font-display font-extrabold text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.05] tracking-tight text-[#F5F5F5]">
            de estilo.
          </span>
        </div>
      </div>

      {/* Two-Column Editorial Split (Inspired by Reference Bottom Section) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Monograph Card */}
        <div className="lg:col-span-5 rounded-[28px] bg-[#181818] border border-white/10 p-7 sm:p-9 flex flex-col justify-between gap-8">
          <div className="flex items-start justify-between gap-4">
            <GoldDiamondMandala className="w-12 h-12 shrink-0" />
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar sobre personalização"
              className="w-11 h-11 rounded-full bg-[#F5F5F5] text-[#141414] hover:bg-[#E5C36B] flex items-center justify-center shrink-0 transition-colors"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#F5F5F5] tracking-tight">
                Sob Medida
              </p>
              <div className="flex items-center">
                {CLIENT_AVATARS.slice(0, 3).map((avatar, i) => (
                  <div
                    key={avatar.src}
                    className={`w-9 h-9 rounded-full overflow-hidden border border-[#141414] ${
                      i > 0 ? '-ml-2.5' : ''
                    }`}
                  >
                    <SmartImage
                      src={avatar.src}
                      alt={avatar.alt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="h-[1px] bg-white/10" />

            <p className="text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
              Os Grillz são joias dentais personalizadas que permitem expressar
              personalidade através do sorriso. Cada peça é desenvolvida sob
              medida, respeitando o estilo e a proposta de cada cliente.
            </p>
          </div>
        </div>

        {/* Right: Interactive Vertical Slice Showcase */}
        <div className="lg:col-span-7 flex flex-col sm:flex-row gap-3.5 min-h-[420px] sm:min-h-[460px]">
          {/* Active Spotlight Frame */}
          <div className="relative flex-1 rounded-[28px] overflow-hidden bg-[#202020] border border-white/10">
            <SmartImage
              src={activePiece.src}
              alt={activePiece.alt}
              className="w-full h-full object-cover object-center transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/25 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#E5C36B] font-medium">
                  Peça em Destaque
                </p>
                <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#F5F5F5]">
                  {activePiece.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#A5A5A5]">
                  {activePiece.subtitle}
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar sobre ${activePiece.title}`}
                className="w-10 h-10 rounded-full border border-white/25 bg-[#141414]/70 backdrop-blur-sm text-[#F5F5F5] hover:border-[#E5C36B] hover:text-[#E5C36B] flex items-center justify-center shrink-0 transition-colors"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Clickable Vertical Slices (Reference-Inspired) */}
          <div className="flex sm:flex-col lg:flex-row gap-3.5 shrink-0">
            {inactivePieces.map((piece) => (
              <button
                key={piece.id}
                type="button"
                onClick={() => setActiveId(piece.id)}
                className="group flex-1 sm:flex-initial sm:w-full lg:w-[88px] rounded-[24px] bg-[#181818] hover:bg-[#202020] border border-white/10 hover:border-[#E5C36B]/45 p-4 flex lg:flex-col items-center justify-between gap-4 transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full border border-white/15 group-hover:border-[#E5C36B] text-[#A5A5A5] group-hover:text-[#E5C36B] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>

                <span className="font-display font-semibold text-xs sm:text-sm text-[#F5F5F5] lg:[writing-mode:vertical-rl] lg:rotate-180 whitespace-nowrap">
                  {piece.title}
                </span>

                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/15 shrink-0">
                  <SmartImage
                    src={piece.src}
                    alt={piece.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
