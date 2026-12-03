import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/content';

export default function Navbar({ onWhatsApp }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-sandDark/70 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        <a href="#" className="group flex flex-col min-w-0">
          <span className="font-serif text-xl sm:text-[26px] font-semibold tracking-tight text-espresso group-hover:text-terracotta transition-colors truncate">
            {SITE_CONFIG.brandName}
          </span>
          <span className="text-[10px] tracking-[0.18em] text-taupe font-medium -mt-0.5 truncate">
            {SITE_CONFIG.subtitle}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-taupe">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-terracotta transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              onWhatsApp('Hola Joennys, me gustaría solicitar información para agendar una consulta.')
            }
            className="inline-flex items-center gap-1.5 sm:gap-2 bg-terracotta hover:bg-terracottaDark text-white text-xs sm:text-sm font-medium px-4 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>
              Agendar<span className="hidden md:inline"> cita</span>
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-espresso hover:bg-sand transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-cream border-b border-sandDark px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-espresso hover:text-terracotta"
            >
              {link.mobileLabel}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
