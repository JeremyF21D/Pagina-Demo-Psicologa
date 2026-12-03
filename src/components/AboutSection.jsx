import { useState } from 'react';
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
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="sobre-mi" className="py-8 md:py-16 lg:py-24 border-t border-sandDark/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Móvil (< 768px): tarjeta blanca compacta horizontal */}
        <Reveal className="md:hidden bg-white rounded-3xl p-5 shadow-sm border border-sandDark/70">
          <div className="flex items-center gap-4">
            <img
              src="/images/joennys-perfil.jpg"
              alt="Joennys Travez - Psicóloga y Sexóloga"
              className="w-24 h-28 object-cover object-top rounded-2xl shrink-0 shadow-sm border border-sandDark/50 bg-sand"
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/240x300/F8EEED/251216?text=Joennys';
              }}
            />

            <div className="min-w-0 flex-1 space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold block">
                Sobre mí
              </span>
              <BlurText
                as="h2"
                text="Hola, soy Joennys Travez"
                effect="blur"
                animateBy="words"
                direction="top"
                trigger="view"
                delay={90}
                stepDuration={0.35}
                blur={10}
                distance={25}
                className="font-serif text-xl font-semibold text-espresso leading-tight"
              />
              <p className="text-xs text-taupe leading-relaxed">
                Te acompaño a comprender tus emociones, derribar tabúes y construir vínculos sanos, conscientes y placenteros.
              </p>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:text-terracottaDark transition-colors cursor-pointer pt-0.5"
              >
                <span>{expanded ? 'Mostrar menos ↑' : 'Conóceme más →'}</span>
              </button>
            </div>
          </div>

          {expanded && (
            <div className="mt-5 pt-4 border-t border-sandDark/60 space-y-3">
              <p className="text-xs text-taupe leading-relaxed">
                Soy psicóloga especialista en{' '}
                <strong className="font-semibold text-espresso">
                  sexología clínica y terapia de pareja
                </strong>
                . En mi consulta encontrarás un entorno humano, cercano y ético donde podrás expresarte con total libertad.
              </p>

              <div className="grid grid-cols-1 gap-2.5">
                {PILLARS.map((pillar) => {
                  const Icon = PILLAR_ICONS[pillar.icon];
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-3 p-3 rounded-2xl bg-sand/70 border border-sandDark/60"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-gold flex items-center justify-center shrink-0 shadow-sm">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-espresso text-xs">{pillar.title}</h3>
                        <p className="text-[11px] text-taupe mt-0.5 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </Reveal>

        {/* Escritorio (>= 768px): 2 columnas amplias sin tarjeta blanca */}
        <div className="hidden md:grid md:grid-cols-12 md:gap-10 lg:gap-14 md:items-center">
          <Reveal className="md:col-span-5 relative">
            <div className="relative w-4/5 rounded-3xl overflow-hidden shadow-soft border-4 border-white aspect-[3/4] bg-sand">
              <img
                src="/images/joennys-perfil.jpg"
                alt="Retrato cercano de Joennys Travez"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://placehold.co/500x650/F8EEED/251216?text=Retrato+Joennys';
                }}
              />
            </div>

            <div className="w-3/5 rounded-2xl overflow-hidden shadow-card border-4 border-cream aspect-square bg-sand ml-auto -mt-28 lg:-mt-36 relative z-10">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=85"
                alt="Ambiente de consulta cálido"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://placehold.co/400x400/EAD9D7/251216?text=Consulta+Acogedora';
                }}
              />
            </div>
          </Reveal>

          <Reveal className="md:col-span-7 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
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
              className="font-serif text-3xl lg:text-4xl font-semibold text-espresso leading-tight"
            />

            <div className="space-y-4 text-taupe leading-relaxed text-base">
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

            <div className="pt-2 space-y-4">
              {PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon];
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-sand/70 border border-sandDark/60"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white text-gold flex items-center justify-center shrink-0 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-espresso text-base">{pillar.title}</h3>
                      <p className="text-sm text-taupe mt-0.5">{pillar.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
