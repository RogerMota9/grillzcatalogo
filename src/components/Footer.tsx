import {
  BRAND_ASSETS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/brand';
import { SmartImage } from './SmartImage';

export function Footer() {
  return (
    <footer className="px-4 sm:px-6 lg:px-8 pt-6 pb-20 sm:pb-10 max-w-[1340px] mx-auto">
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-black border border-[#E5C36B]/35 shrink-0">
            <SmartImage
              src={BRAND_ASSETS.logo}
              alt="Logo Grillz Infinity"
              className="w-full h-full object-cover scale-110"
              fallbackLabel="GI"
            />
          </div>
          <div>
            <p className="font-display font-bold text-sm text-[#F5F5F5]">
              GRILLZ INFINITY
            </p>
            <p className="text-xs text-[#A5A5A5]">
              Seu sorriso merece ser uma joia.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A5A5A5]">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E5C36B] transition-colors"
          >
            Instagram · {INSTAGRAM_HANDLE}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E5C36B] transition-colors tabular-nums"
          >
            WhatsApp · {WHATSAPP_DISPLAY}
          </a>
          <span>Icaraí, Niterói — RJ</span>
        </div>

        <p className="text-xs text-[#A5A5A5]/80">
          © {new Date().getFullYear()} Grillz Infinity. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
