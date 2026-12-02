import { ChevronRight, Compass, Flame, Heart, Sun } from 'lucide-react';
import { SERVICES } from '../data/content';
import BlurText from './BlurText';
import Reveal from './Reveal';

const SERVICE_ICONS = {
  Flame,
  Heart,
  Sun,
  Compass,
};

export default function ServicesSection({ onWhatsApp }) {
  return (
    <section id="servicios" className="py-12 lg:py-24 bg-sand">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Especialidades
          </span>
          <BlurText
            as="h2"
            text="¿En qué puedo acompañarte?"
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="view"
            delay={100}
            stepDuration={0.35}
            blur={10}
            distance={30}
            className="justify-center font-serif text-2xl sm:text-4xl font-semibold text-espresso mt-2"
          />
          <p className="text-taupe mt-2.5 sm:mt-3 text-sm sm:text-base">
            Abordaje terapéutico adaptado a tus necesidades individuales o en pareja para recuperar tu equilibrio emocional e íntimo.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <Reveal
                key={service.title}
                className="bg-cream rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 border border-sandDark/80 shadow-soft hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-terracotta/12 text-terracotta flex items-center justify-center mb-3 sm:mb-6">
                    <Icon className="w-4 h-4 sm:w-6 sm:h-6" />
                  </div>
                  <h3 className="font-serif text-sm sm:text-xl font-semibold text-espresso mb-1.5 sm:mb-3 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-taupe leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onWhatsApp(service.whatsappMessage)}
                  className="mt-3 sm:mt-6 inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-semibold text-terracotta hover:text-terracottaDark transition-colors cursor-pointer text-left"
                >
                  <span>Consultar</span>
                  <span className="hidden sm:inline">sobre este servicio</span>
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
