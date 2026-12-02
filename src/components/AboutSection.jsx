import { Globe, HeartHandshake, ShieldCheck } from 'lucide-react';
import { PILLARS } from '../data/content';
import BlurText from './BlurText';
import Reveal from './Reveal';

const PILLAR_ICONS = {
  HeartHandshake,
  ShieldCheck,
  Globe,
};

export default function AboutSection() {
  return (
    <section id="sobre-mi" className="py-8 md:py-16 lg:py-24 border-t border-sandDark/50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-center">
        {/* Collage solo visible en tablet/escritorio (>= 768px) */}
        <Reveal className="hidden md:block lg:col-span-5 relative max-w-sm lg:max-w-none mx-auto w-full">
          <div className="relative w-4/5 rounded-3xl overflow-hidden shadow-soft border-4 border-white aspect-[3/4] bg-sand">
            <img
              src="/images/joennys-consulta.jpg"
              alt="Retrato cercano de Joennys Travez"
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/500x650/F2EBE3/4A3B32?text=Retrato+Joennys';
              }}
            />
          </div>

          <div className="hidden md:block w-3/5 rounded-2xl overflow-hidden shadow-card border-4 border-cream aspect-square bg-sand ml-auto -mt-28 lg:-mt-36 relative z-10">
            <img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=85"
              alt="Ambiente de consulta cálido"
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/400x400/E6DDD2/4A3B32?text=Consulta+Acogedora';
              }}
            />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7 space-y-4 sm:space-y-6">
          {/* Encabezado compacto con foto integrada en móvil (< 768px) */}
          <div className="flex md:hidden items-center gap-4">
            <img
              src="/images/joennys-consulta.jpg"
              alt="Retrato cercano de Joennys Travez"
              className="w-28 h-36 rounded-2xl object-cover object-top shrink-0 shadow-soft border-2 border-white bg-sand"
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/224x288/F2EBE3/4A3B32?text=Joennys';
              }}
            />
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                Sobre mí
              </span>
              <BlurText
                as="h2"
                text="Hola, soy Joennys Travez"
                effect="blur"
                animateBy="words"
                direction="top"
                trigger="view"
                delay={100}
                stepDuration={0.35}
                blur={10}
                distance={30}
                className="font-serif text-2xl font-semibold text-espresso leading-tight mt-1"
              />
              <p className="text-xs text-taupe mt-1.5 font-medium">
                Psicóloga · Sexóloga · Terapia de Pareja
              </p>
            </div>
          </div>

          {/* Encabezado escritorio/tablet */}
          <div className="hidden md:block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Conóceme
            </span>
            <BlurText
              as="h2"
              text="Hola, soy Joennys Travez"
              effect="blur"
              animateBy="words"
              direction="top"
              trigger="view"
              delay={100}
              stepDuration={0.35}
              blur={10}
              distance={30}
              className="font-serif text-3xl sm:text-4xl font-semibold text-espresso leading-tight"
            />
          </div>

          <div className="space-y-3 sm:space-y-4 text-taupe leading-relaxed text-sm sm:text-base">
            <p>
              Soy psicóloga especialista en{' '}
              <strong className="font-semibold text-espresso">
                sexología clínica y terapia de pareja
              </strong>
              . Mi propósito es acompañarte a derribar tabúes, comprender tus emociones y construir relaciones más sanas, conscientes y placenteras.
            </p>
            <p>
              Sé que dar el primer paso para hablar sobre tu intimidad, tus miedos o los conflictos en tu relación puede generar dudas. En mi consulta encontrarás un entorno humano, cercano y ético donde podrás expresarte con total libertad, sin etiquetas ni juicios.
            </p>
          </div>

          <div className="pt-2 sm:pt-4 flex flex-wrap gap-2 sm:gap-3 lg:flex-col lg:gap-4">
            {PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="inline-flex lg:flex items-center lg:items-start gap-2 sm:gap-3 lg:gap-4 px-3.5 py-2 lg:p-4 rounded-full lg:rounded-2xl bg-sand/70 lg:bg-sand/50 border border-sandDark/70 lg:border-sandDark/60"
                >
                  <div className="w-6 h-6 lg:w-10 lg:h-10 rounded-full lg:rounded-xl bg-white text-terracotta flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-3.5 h-3.5 lg:w-5 lg:h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-espresso text-xs sm:text-sm lg:text-base">
                      {pillar.title}
                    </h3>
                    <p className="hidden lg:block text-sm text-taupe mt-0.5">{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
