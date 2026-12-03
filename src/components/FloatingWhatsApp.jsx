import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp({ onWhatsApp }) {
  return (
    <button
      type="button"
      onClick={() =>
        onWhatsApp('Hola Joennys, me gustaría recibir información sobre tus consultas.')
      }
      aria-label="Contactar por WhatsApp"
      className="hidden md:flex fixed bottom-6 right-6 z-40 group items-center gap-2.5 bg-terracotta hover:bg-terracottaDark text-white pl-4 pr-5 py-3.5 rounded-full shadow-card hover:scale-105 transition-all cursor-pointer"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-300" />
      </span>
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-medium hidden sm:inline">Agendar consulta</span>
    </button>
  );
}
