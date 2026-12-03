import { Instagram, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/content';

export default function Footer({ onWhatsApp, onShowToast }) {
  return (
    <footer className="bg-terracotta text-cream pt-14 pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 pb-12 border-b border-cream/15 text-center md:text-left">
          <div className="max-w-sm">
            <span className="font-serif text-3xl font-semibold text-cream">
              {SITE_CONFIG.brandName}
            </span>
            <p className="text-xs uppercase tracking-[0.2em] text-terracottaLight font-medium mt-1">
              {SITE_CONFIG.fullTitle}
            </p>
            <p className="text-sm text-cream/70 mt-4 leading-relaxed">
              Acompañamiento profesional para el bienestar emocional, afectivo y sexual. Espacio 100% confidencial.
            </p>
          </div>

          <div className="flex flex-col space-y-2.5 text-sm text-cream/80">
            <span className="font-semibold text-cream uppercase tracking-wider text-xs mb-1">
              Navegación
            </span>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-terracottaLight transition-colors"
              >
                {link.mobileLabel}
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center md:items-end space-y-3">
            <span className="font-semibold text-cream uppercase tracking-wider text-xs">
              Conecta conmigo
            </span>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok de Joennys Travez"
                className="w-10 h-10 rounded-full bg-cream/10 hover:bg-terracottaDark text-cream flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onShowToast('Aquí enlazaremos su perfil oficial de Instagram');
                }}
                aria-label="Instagram de Joennys Travez"
                className="w-10 h-10 rounded-full bg-cream/10 hover:bg-terracottaDark text-cream flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() =>
                  onWhatsApp('Hola Joennys, me gustaría solicitar información sobre tus consultas.')
                }
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-cream/10 hover:bg-terracottaDark text-cream flex items-center justify-center transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs text-cream/60">{SITE_CONFIG.handle}</span>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/55 text-center sm:text-left">
          <p className="max-w-2xl">
            <strong>Nota ética:</strong> Este sitio ofrece servicios de atención psicológica y sexológica programada. No constituye un servicio de atención de urgencias médicas o crisis inmediatas.
          </p>
          <p className="shrink-0">© 2026 {SITE_CONFIG.brandName}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
