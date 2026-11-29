import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  GALLERY_WORKS,
  MOLD_TO_SMILE_PAIRS,
  WHATSAPP_URL,
  WorkCategory,
  WorkItem,
} from '../data/brand';
import { GoldSunriseFan } from './GoldMotifs';
import { SmartImage } from './SmartImage';

interface WorksGalleryProps {
  activeCategory: WorkCategory;
  onCategoryChange: (cat: WorkCategory) => void;
}

const FILTER_OPTIONS: { id: WorkCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'moldes', label: 'Nos Moldes' },
  { id: 'clientes', label: 'Clientes' },
];

export function WorksGallery({
  activeCategory,
  onCategoryChange,
}: WorksGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activePairIdx, setActivePairIdx] = useState(0);

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'todos') return GALLERY_WORKS;
    return GALLERY_WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedWork: WorkItem | null =
    selectedIndex !== null ? filteredWorks[selectedIndex] ?? null : null;

  const activePair = MOLD_TO_SMILE_PAIRS[activePairIdx];

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredWorks.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredWorks.length) % filteredWorks.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, filteredWorks.length]);

  const handleCategorySelect = (cat: WorkCategory) => {
    onCategoryChange(cat);
    setSelectedIndex(null);
  };

  return (
    <section
      id="trabalhos"
      className="px-4 sm:px-6 lg:px-8 py-14 sm:py-20 max-w-[1340px] mx-auto"
    >
      {/* Sculptural Two-Row Editorial Header (Inspired by Reference) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <h2 className="font-display font-extrabold text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[0.95] tracking-tight text-[#F5F5F5]">
              Cada Detalhe
            </h2>

            <div className="hidden sm:flex items-center" aria-hidden="true">
              <span className="w-10 h-10 rounded-full border border-white/20" />
              <span className="w-10 h-10 -ml-4 rounded-full bg-[#F5F5F5] text-[#141414] flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </span>
              <span className="w-10 h-10 -ml-4 rounded-full border border-white/20" />
            </div>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E5C36B] hover:bg-[#F2D58A] text-[#141414] text-xs font-bold tracking-wider transition-colors whitespace-nowrap"
          >
            <span>AGENDAR HORÁRIO</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <p className="text-xs sm:text-sm uppercase tracking-[0.12em] text-[#A5A5A5] max-w-md leading-relaxed">
            Conheça alguns dos trabalhos desenvolvidos pela Grillz Infinity.
          </p>

          <div className="flex items-end gap-4 sm:gap-6 self-start lg:self-auto">
            <GoldSunriseFan className="w-16 sm:w-24 h-10 sm:h-12 shrink-0" />
            <span className="font-display font-extrabold text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[0.95] tracking-tight text-[#E5C36B]">
              Uma Identidade
            </span>
          </div>
        </div>
      </div>

      {/* Interactive "Do Molde ao Sorriso" Pair Switcher */}
      <div className="mt-10 rounded-[28px] bg-[#1D1D1D] border border-white/10 p-5 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C36B]">
              Do Molde ao Sorriso
            </p>
            <h3 className="mt-1 font-display font-bold text-lg sm:text-xl text-[#F5F5F5]">
              {activePair.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#A5A5A5] mt-0.5">
              {activePair.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            {MOLD_TO_SMILE_PAIRS.map((pair, idx) => (
              <button
                key={pair.id}
                type="button"
                onClick={() => setActivePairIdx(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                  activePairIdx === idx
                    ? 'bg-[#E5C36B] text-[#141414]'
                    : 'bg-[#141414] text-[#A5A5A5] border border-white/10 hover:text-[#F5F5F5]'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mold Photo */}
          <div className="relative rounded-[20px] overflow-hidden bg-[#141414] aspect-[4/3] sm:aspect-[16/11]">
            <SmartImage
              src={activePair.moldSrc}
              alt={activePair.moldAlt}
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-transparent"
            />
            <span className="absolute bottom-4 left-4 text-xs font-semibold tracking-wider uppercase text-[#E5C36B]">
              01 · No Molde Odontológico
            </span>
          </div>

          {/* Client Smile Photo */}
          <div className="relative rounded-[20px] overflow-hidden bg-[#141414] aspect-[4/3] sm:aspect-[16/11]">
            <SmartImage
              src={activePair.smileSrc}
              alt={activePair.smileAlt}
              className="w-full h-full object-cover object-[center_25%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-transparent"
            />
            <span className="absolute bottom-4 left-4 text-xs font-semibold tracking-wider uppercase text-[#F5F5F5]">
              02 · No Sorriso do Cliente
            </span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filtrar galeria"
          className="inline-flex items-center gap-1.5 flex-wrap"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategorySelect(option.id)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#F5F5F5] text-[#141414] font-semibold'
                    : 'bg-transparent text-[#A5A5A5] border border-white/15 hover:border-white/35 hover:text-[#F5F5F5]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#A5A5A5] tabular-nums">
          {filteredWorks.length} trabalhos selecionados · clique para ampliar
        </span>
      </div>

      {/* Asymmetrical Editorial Gallery Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
        {filteredWorks.map((item, idx) => {
          let colSpan = 'lg:col-span-4';
          let aspect = 'aspect-[4/5]';

          if (activeCategory === 'todos') {
            if (idx === 0 || idx === 4) {
              colSpan = 'lg:col-span-4';
            } else if (idx === 2 || idx === 8) {
              colSpan = 'sm:col-span-2 lg:col-span-8';
              aspect = 'aspect-[4/3] sm:aspect-[16/10]';
            } else if (idx === 1 || idx === 3) {
              colSpan = 'lg:col-span-4';
            }
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative text-left rounded-[24px] overflow-hidden bg-[#202020] border border-white/8 hover:border-[#E5C36B]/50 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5C36B] ${colSpan}`}
            >
              <div className={`w-full overflow-hidden bg-[#191919] ${aspect}`}>
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  className={`w-full h-full object-cover ${
                    item.objectPosition || 'object-center'
                  } group-hover:scale-[1.04] transition-transform duration-500`}
                />
              </div>

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/25 to-transparent opacity-95"
              />

              {/* Corner Actions (Reference Motif) */}
              <span
                aria-hidden="true"
                className="absolute top-4 left-4 w-9 h-9 rounded-full bg-[#141414]/70 backdrop-blur-sm border border-white/15 text-[#F5F5F5] group-hover:bg-[#E5C36B] group-hover:text-[#141414] group-hover:border-[#E5C36B] flex items-center justify-center transition-colors"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>

              <span
                aria-hidden="true"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#141414]/70 backdrop-blur-sm border border-white/15 text-[#F5F5F5] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </span>

              {/* Clean Unboxed Card Caption */}
              <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#E5C36B]">
                    {item.category === 'moldes' ? 'No Molde' : 'Cliente'}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-base sm:text-lg text-[#F5F5F5] leading-snug">
                    {item.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A5A5A5]">{item.subtitle}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Reference-Style Counter & Pagination Indicator */}
      <div className="mt-8 flex items-center justify-between gap-4 pt-4">
        <span className="text-sm font-medium text-[#A5A5A5] tabular-nums">
          <strong className="text-[#F5F5F5]">{filteredWorks.length}</strong> /{' '}
          {GALLERY_WORKS.length}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedIndex(0)}
            aria-label="Abrir primeiro trabalho ampliado"
            className="w-10 h-10 rounded-full border border-white/15 text-[#A5A5A5] hover:text-[#F5F5F5] hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setSelectedIndex(filteredWorks.length > 1 ? 1 : 0)}
            aria-label="Abrir próximo trabalho ampliado"
            className="w-10 h-10 rounded-full border border-[#E5C36B]/50 text-[#E5C36B] hover:bg-[#E5C36B] hover:text-[#141414] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Filmstrip */}
      {selectedWork && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.label}
          className="fixed inset-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-5xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#E5C36B]">
                {selectedWork.category === 'moldes' ? 'No Molde' : 'Cliente'} ·{' '}
                <span className="tabular-nums">
                  {selectedIndex + 1} / {filteredWorks.length}
                </span>
              </p>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#F5F5F5]">
                {selectedWork.label}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Fechar visualização ampliada"
              className="w-11 h-11 rounded-full bg-[#202020] border border-white/15 text-[#F5F5F5] hover:border-[#E5C36B] hover:text-[#E5C36B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Photo */}
          <div
            className="relative flex-1 flex items-center justify-center my-3 max-w-5xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setSelectedIndex(
                  (selectedIndex - 1 + filteredWorks.length) %
                    filteredWorks.length
                )
              }
              aria-label="Imagem anterior"
              className="absolute left-1 sm:left-3 z-10 w-11 h-11 rounded-full bg-[#141414]/85 border border-white/15 text-[#F5F5F5] hover:border-[#E5C36B] hover:text-[#E5C36B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-h-full max-w-full rounded-2xl overflow-hidden bg-[#181818] border border-white/10 shadow-2xl flex items-center justify-center">
              <SmartImage
                src={selectedWork.src}
                alt={selectedWork.alt}
                loading="eager"
                className="max-h-[64vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedIndex((selectedIndex + 1) % filteredWorks.length)
              }
              aria-label="Próxima imagem"
              className="absolute right-1 sm:right-3 z-10 w-11 h-11 rounded-full bg-[#141414]/85 border border-white/15 text-[#F5F5F5] hover:border-[#E5C36B] hover:text-[#E5C36B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Filmstrip & Action */}
          <div
            className="max-w-5xl w-full mx-auto space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-center gap-2 overflow-x-auto py-1">
              {filteredWorks.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Ver ${thumb.label}`}
                  className={`w-12 h-12 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    idx === selectedIndex
                      ? 'border-[#E5C36B] scale-105'
                      : 'border-white/10 opacity-55 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={thumb.src}
                    alt={thumb.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/10">
              <p className="text-xs sm:text-sm text-[#A5A5A5] text-center sm:text-left">
                {selectedWork.subtitle}
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E5C36B] hover:bg-[#F2D58A] text-[#141414] text-xs font-bold transition-colors whitespace-nowrap"
              >
                <span>Quero agendar um horário</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
