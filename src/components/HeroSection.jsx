import { ArrowUpRight, Lock, Sparkles, Video } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import BlurText from './BlurText';
import Reveal from './Reveal';

export default function HeroSection({ onWhatsApp }) {
  return (
    <section className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-16 lg:pb-24">
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sand/80 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-24 w-72 h-72 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
        <Reveal className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand border border-sandDark text-terracotta text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
            {SITE_CONFIG.fullTitle}
          </div>

          <BlurText
            as="h1"
            text="Conecta con el amor, tu plenitud y contigo mismo."
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={90}
            stepDuration={0.35}
            blur={10}
            distance={35}
            className="justify-center lg:justify-start font-serif text-3xl sm:text-5xl lg:text-[54px] font-semibold text-espresso leading-[1.14] tracking-tight"
          />

          <BlurText
            as="p"
            text="Un espacio seguro, confidencial y libre de juicios para sanar tus vínculos, transformar tu intimidad y recuperar tu bienestar emocional con acompañamiento profesional."
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={35}
            stepDuration={0.3}
            blur={8}
            distance={20}
            className="justify-center lg:justify-start text-sm sm:text-lg text-taupe leading-relaxed max-w-2xl mx-auto lg:mx-0"
          />

          <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() =>
                onWhatsApp('Hola Joennys, me gustaría recibir información para agendar mi primera consulta.')
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-terracotta hover:bg-terracottaDark text-white text-sm sm:text-base font-medium px-6 py-3.5 sm:px-7 sm:py-4 rounded-full shadow-card hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Agendar mi primera consulta</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="#modalidades"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sand/70 hover:bg-sand text-espresso text-sm sm:text-base font-medium px-6 py-3 sm:px-7 sm:py-4 rounded-full border border-sandDark transition-all"
            >
              <span>Ver planes y modalidades</span>
            </a>
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 sm:gap-x-5 gap-y-1.5 text-xs sm:text-sm text-taupe font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-terracotta" />
              100% Confidencial
            </span>
            <span className="text-sandDark">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-terracotta" />
              Atención Online y Presencial
            </span>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative rounded-3xl overflow-hidden shadow-card border-4 border-white bg-sand aspect-[4/3] h-64 sm:h-72 lg:h-auto lg:aspect-[4/5]">
            <img
              src="/images/joennys-hero.jpg"
              alt="Joennys Travez - Psicóloga y Sexóloga"
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/600x750/F2EBE3/4A3B32?text=Foto+Principal+Joennys';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
          </div>

          <div className="hidden sm:flex absolute -bottom-5 left-4 right-4 sm:right-auto sm:-left-6 bg-cream/95 backdrop-blur-md border border-sandDark rounded-2xl p-4 shadow-soft items-center gap-3.5 max-w-xs mx-auto sm:mx-0">
            <div className="w-11 h-11 rounded-xl bg-terracotta/15 text-terracotta flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-espresso">Espacio libre de tabúes</p>
              <p className="text-xs text-taupe mt-0.5">+500 sesiones acompañadas con calidez</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
