import { ArrowUpRight, Plus } from 'lucide-react';
import { BRAND_ASSETS, CLIENT_AVATARS } from '../data/brand';
import { GoldDiamondMandala, GoldWaveContour } from './GoldMotifs';
import { SmartImage } from './SmartImage';

interface BrandPresentationProps {
  onSelectClients: () => void;
}

export function BrandPresentation({ onSelectClients }: BrandPresentationProps) {
  return (
    <section
      id="apresentacao"
      className="px-4 sm:px-6 lg:px-8 pb-8 max-w-[1340px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Bento: Emblem + Mold Piece + Brand Story */}
        <div className="lg:col-span-7 rounded-[28px] bg-[#1D1D1D] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Overlapping Emblem + Mold Photo Circle */}
          <div className="flex items-center shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#141414] border border-white/10 flex items-center justify-center">
              <GoldDiamondMandala className="w-12 h-12" />
            </div>
            <div className="w-24 h-24 sm:w-28 sm:h-28 -ml-6 rounded-full overflow-hidden border-2 border-[#1D1D1D] bg-[#202020] shadow-xl">
              <SmartImage
                src={BRAND_ASSETS.presentationMold}
                alt="Grillz dourado completo sobre molde odontológico"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Brand Manifesto Copy */}
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C36B]">
              GRILLZ INFINITY
            </p>
            <h2 className="mt-1.5 font-display font-bold text-xl sm:text-2xl text-[#F5F5F5] leading-snug">
              Criada para você que deseja transformar seu sorriso em uma verdadeira joia.
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-[#A5A5A5] leading-relaxed">
              Trabalhamos com Grillz artesanais, feitos sob medida, com
              atendimento personalizado e modelos exclusivos que combinam com a
              sua personalidade e estilo. Cada detalhe é pensado para
              proporcionar uma experiência única, sofisticada e exclusiva.
            </p>
            <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-white/10">
              <span className="text-xs font-medium text-[#F5F5F5]">
                Reserve seu horário — seu sorriso merece ser uma joia.
              </span>
              <a
                href="#trabalhos"
                aria-label="Conhecer os trabalhos"
                className="w-9 h-9 rounded-full border border-dashed border-white/30 hover:border-[#E5C36B] text-[#F5F5F5] hover:text-[#E5C36B] flex items-center justify-center shrink-0 transition-colors"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Gold Card: Real Clients Choosing Grillz Infinity */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-[28px] bg-[#E5C36B] text-[#141414] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <GoldWaveContour className="absolute inset-0 w-full h-full pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight">
                Quem Usa
              </span>
              <span className="px-3 py-1 rounded-full bg-[#141414] text-[#F5F5F5] text-xs font-semibold">
                Grillz Infinity
              </span>
            </div>

            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="w-3 h-3 rounded-full bg-[#141414]" />
              <span className="w-3 h-3 rounded-full bg-[#141414]/65" />
              <span className="w-3 h-3 rounded-full bg-[#141414]/30" />
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center">
              {CLIENT_AVATARS.map((avatar, index) => (
                <div
                  key={avatar.src}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-[#E5C36B] bg-[#141414] ${
                    index > 0 ? '-ml-3.5' : ''
                  }`}
                >
                  <SmartImage
                    src={avatar.src}
                    alt={avatar.alt}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onSelectClients}
              aria-label="Ver clientes usando as peças na galeria"
              className="w-12 h-12 rounded-full bg-[#141414]/15 hover:bg-[#141414] text-[#141414] hover:text-[#E5C36B] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
