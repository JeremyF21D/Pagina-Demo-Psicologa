import { MessageCircle, X } from 'lucide-react';

export default function PreviewToast({ message, visible, onClose }) {
  return (
    <div
      className={`fixed bottom-24 right-6 left-6 sm:left-auto sm:w-96 z-50 bg-white border border-sandDark rounded-2xl p-4 shadow-card transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
          <MessageCircle className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-espresso">
              Simulación WhatsApp
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar notificación"
              className="text-taupe hover:text-espresso cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-taupe mt-1 leading-relaxed italic">{message}</p>
          <p className="text-[11px] text-terracotta font-medium mt-2">
            ✓ Al conectar su número real, abrirá WhatsApp con este texto listo para enviar.
          </p>
        </div>
      </div>
    </div>
  );
}
