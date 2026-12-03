import { Laptop, Lock, MapPin, MessageCircle, Sparkles, Video } from 'lucide-react';
import BlurText from './BlurText';
import Reveal from './Reveal';

export default function HeroSection({ onWhatsApp }) {
  return (
    <section className="relative overflow-hidden bg-cream pt-4 pb-10 md:pt-8 md:pb-0">
      {/* VISTA MÓVIL (< 768px): Silueta sin fondo con formas geométricas + tarjeta blanca flotante */}
      <div className="md:hidden max-w-sm mx-auto px-4">
        <Reveal className="relative w-full h-72 overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            <polygon points="80,300 220,20 390,20 390,300" fill="#EADAD4" />
            <polygon points="10,300 160,115 395,215 395,300" fill="#581622" />
          </svg>
          <img
            src="/images/joennys-sin-fondo.png"
            alt="Joennys Travez - Psicóloga y Sexóloga Clínica"
            className="mx-auto h-full w-auto object-contain object-bottom relative z-10 block"
          />
        </Reveal>

        <Reveal className="bg-white rounded-3xl p-5 shadow-lg border border-sandDark/50 -mt-6 relative z-20 w-full space-y-3.5 text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream border border-sandDark text-[11px] font-semibold tracking-[0.14em] uppercase text-terracotta">
            <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Psicóloga · Sexóloga Clínica</span>
          </div>

          <BlurText
            as="h1"
            text="Espacio seguro para tu intimidad y tus relaciones."
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={85}
            stepDuration={0.35}
            blur={10}
            distance={30}
            className="justify-center font-serif text-[28px] sm:text-4xl font-semibold text-espresso leading-[1.14] tracking-tight"
          />

          <BlurText
            as="p"
            text="Terapia sexual, individual y de pareja con Joennys Travez. Sin tabúes, sin juicios, con absoluta confidencialidad."
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={35}
            stepDuration={0.3}
            blur={8}
            distance={20}
            className="justify-center text-sm text-taupe leading-relaxed"
          />

          <div className="pt-0.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-taupe font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-gold" />
              100% Confidencial
            </span>
            <span className="text-sandDark">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Laptop className="w-3.5 h-3.5 text-gold" />
              Online y Presencial
            </span>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() =>
                onWhatsApp('Hola Joennys, me gustaría agendar mi primera sesión de consulta.')
              }
              className="w-full flex items-center justify-center gap-2 whitespace-nowrap bg-terracotta hover:bg-terracottaDark text-white text-sm font-medium py-3.5 px-4 rounded-full shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] cursor-pointer"
            >
              <span>Agendar por WhatsApp</span>
              <MessageCircle className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </Reveal>
      </div>

      {/* FORMAS GEOMÉTRICAS DE FONDO EN ESCRITORIO (>= 768px) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-0 bottom-0 top-0 w-1/2 overflow-hidden pointer-events-none z-0"
      >
        <svg
          viewBox="0 0 800 720"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          {/* Forma poligonal / flecha angular en arena suave */}
          <polygon
            points="210,720 490,40 800,40 800,720"
            fill="#EADAD4"
          />
          {/* Forma poligonal angular amplia en vinotinto que cruza */}
          <polygon
            points="60,720 350,240 800,470 800,720"
            fill="#581622"
          />
        </svg>
      </div>

      {/* VISTA ESCRITORIO (>= 768px) */}
      <div className="hidden md:flex max-w-6xl mx-auto px-8 items-stretch justify-between gap-6 relative z-10">
        {/* Columna izquierda */}
        <Reveal className="relative z-10 self-center max-w-xl py-12 lg:py-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sand/80 border border-sandDark text-[11px] font-semibold tracking-[0.16em] uppercase text-terracotta mb-5">
            <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Psicóloga · Sexóloga Clínica</span>
          </div>

          <BlurText
            as="h1"
            text="Espacio seguro para tu intimidad y tus relaciones."
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={85}
            stepDuration={0.35}
            blur={10}
            distance={30}
            className="justify-start font-serif text-5xl lg:text-6xl font-semibold text-[#251216] leading-tight mb-4"
          />

          <BlurText
            as="p"
            text="Terapia sexual, individual y de pareja con Joennys Travez. Sin tabúes, sin juicios, con absoluta confidencialidad."
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={35}
            stepDuration={0.3}
            blur={8}
            distance={20}
            className="justify-start text-lg text-taupe leading-relaxed mb-8 max-w-lg"
          />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() =>
                onWhatsApp('Hola Joennys, me gustaría agendar mi primera consulta.')
              }
              className="inline-flex items-center justify-center gap-2 bg-[#581622] hover:bg-terracottaDark text-white rounded-full py-3.5 px-7 font-medium shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] cursor-pointer"
            >
              <span>Agendar primera consulta • WhatsApp</span>
              <MessageCircle className="w-4 h-4 shrink-0" />
            </button>

            <a
              href="#modalidades"
              className="inline-flex items-center justify-center gap-2 bg-[#F8EEED] hover:bg-[#EADAD4] text-[#581622] border border-sandDark rounded-full py-3.5 px-7 font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
            >
              <span>Ver planes y modalidades</span>
            </a>
          </div>

          {/* Barra inferior de datos */}
          <div className="bg-white/80 backdrop-blur-sm border border-sandDark/70 py-4 px-6 rounded-2xl flex flex-wrap lg:flex-nowrap gap-5 lg:gap-7 items-center mt-8 shadow-sm">
            <div className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-gold shrink-0" />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-espresso">100% Confidencial</p>
                <p className="text-[11px] text-taupe">Ética y privacidad absoluta</p>
              </div>
            </div>

            <span className="hidden lg:block w-px h-7 bg-sandDark" />

            <div className="flex items-center gap-2.5">
              <Video className="w-4 h-4 text-gold shrink-0" />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-espresso">Modalidad Online</p>
                <p className="text-[11px] text-taupe">Desde cualquier lugar</p>
              </div>
            </div>

            <span className="hidden lg:block w-px h-7 bg-sandDark" />

            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0" />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-espresso">Consulta Presencial</p>
                <p className="text-[11px] text-taupe">Espacio seguro</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Columna derecha: silueta recortada sin contenedor ni bordes, alineada abajo */}
        <Reveal className="relative z-10 self-end mt-auto shrink-0 bg-transparent border-0 shadow-none rounded-none flex items-end justify-end">
          <img
            src="/images/joennys-sin-fondo.png"
            alt="Joennys Travez - Psicóloga y Sexóloga Clínica"
            className="h-[520px] lg:h-[600px] w-auto object-contain object-bottom block bg-transparent border-0 shadow-none rounded-none"
          />
        </Reveal>
      </div>
    </section>
  );
}
