import { BookOpen, ChevronRight, Flower2, HeartHandshake, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/content';
import BlurText from './BlurText';
import Reveal from './Reveal';

const SERVICE_ICONS = {
  Flower2,
  HeartHandshake,
  Sparkles,
  BookOpen,
};

export default function ServicesSection({ onWhatsApp }) {
  return (
    <section id="servicios" className="py-10 md:py-16 lg:py-24 bg-[#F8EEED] border-y border-[#581622]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            Cómo te acompaño
          </span>
          <BlurText
            as="h2"
            text="Especialidades terapéuticas"
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="view"
            delay={90}
            stepDuration={0.35}
            blur={10}
            distance={25}
            className="justify-center font-serif text-2xl sm:text-4xl font-semibold text-espresso mt-2"
          />
        </Reveal>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon] || Sparkles;
            return (
              <Reveal
                key={service.title}
                className="group bg-white rounded-2xl sm:rounded-3xl p-4 md:p-6 border border-[#581622]/10 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:border-[#581622]/30 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#F8EEED] text-gold group-hover:scale-105 group-hover:bg-[#581622] group-hover:text-white transition-all duration-300 flex items-center justify-center mb-3 sm:mb-5 shadow-sm border border-[#581622]/10">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h3 className="font-serif text-sm sm:text-lg font-semibold text-terracotta mb-1.5 sm:mb-2.5 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-taupe leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onWhatsApp(service.whatsappMessage)}
                  className="mt-3 sm:mt-5 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-terracotta hover:text-terracottaDark transition-colors cursor-pointer text-left"
                >
                  <span>Consultar</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
