import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND_ASSETS, INSTAGRAM_URL, WHATSAPP_URL } from '../data/brand';
import { SmartImage } from './SmartImage';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Trabalhos', href: '#trabalhos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6 lg:px-8 max-w-[1340px] mx-auto">
      <div className="flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-5 py-2.5 rounded-full bg-[#191919]/85 backdrop-blur-md border border-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
        {/* Brand Lockup with Official Logo */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C36B] rounded-full"
          aria-label="Grillz Infinity — Início"
        >
          <div className="w-9 h-9 rounded-full overflow-hidden bg-black border border-[#E5C36B]/40 shrink-0">
            <SmartImage
              src={BRAND_ASSETS.logo}
              alt="Logo Grillz Infinity"
              loading="eager"
              className="w-full h-full object-cover scale-110"
              fallbackLabel="GI"
            />
          </div>
          <span className="font-display font-bold tracking-tight text-sm sm:text-base text-[#F5F5F5]">
            GRILLZ <span className="text-[#E5C36B]">INFINITY</span>
          </span>
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-wide text-[#A5A5A5]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-[#F5F5F5] transition-colors duration-150 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#E5C36B] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C36B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-medium text-[#F5F5F5]/90 hover:text-[#E5C36B] border border-white/15 hover:border-[#E5C36B]/50 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Instagram
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-semibold text-[#141414] bg-[#E5C36B] hover:bg-[#F2D58A] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Agendar horário</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-[#202020] text-[#F5F5F5] hover:border-[#E5C36B]/50 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 p-4 rounded-[26px] bg-[#191919]/95 backdrop-blur-md border border-white/10 shadow-2xl">
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl text-sm font-medium text-[#F5F5F5] hover:bg-[#202020] hover:text-[#E5C36B] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 pt-3 border-t border-white/10 flex items-center gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-full text-xs font-medium text-[#F5F5F5] border border-white/15"
              >
                Instagram
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-full text-xs font-semibold text-[#141414] bg-[#E5C36B]"
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
