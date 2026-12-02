export default function PreviewBanner() {
  return (
    <div className="bg-espresso text-cream/90 text-xs py-2 px-4 text-center flex flex-wrap items-center justify-center gap-2">
      <span className="inline-flex items-center gap-1.5 font-medium">
        <span className="w-2 h-2 rounded-full bg-terracottaLight animate-pulse" />
        Vista previa interactiva de diseño
      </span>
      <span className="hidden sm:inline text-cream/40">•</span>
      <span className="text-cream/75">
        Fotografías referenciales listas para reemplazar por la sesión real de Joennys Travez
      </span>
    </div>
  );
}
