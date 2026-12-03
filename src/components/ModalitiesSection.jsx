import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { PLANS } from '../data/content';
import BlurText from './BlurText';
import Reveal from './Reveal';

export default function ModalitiesSection({ onWhatsApp }) {
  const trackRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

  const updateActiveDot = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children).sort((a, b) => a.offsetLeft - b.offsetLeft);
    if (!cards.length) return;

    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(center - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveDot(closestIndex);
  }, []);

  useEffect(() => {
    updateActiveDot();
    window.addEventListener('resize', updateActiveDot);
    return () => window.removeEventListener('resize', updateActiveDot);
  }, [updateActiveDot]);

  const scrollToDot = (dotIndex) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children).sort((a, b) => a.offsetLeft - b.offsetLeft);
    const target = cards[dotIndex];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section id="modalidades" className="py-12 lg:py-24 bg-[#F4ECEA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-6 lg:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Planes y Sesiones
          </span>
          <BlurText
            as="h2"
            text="Modalidades de Acompañamiento"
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
            Elige la opción que mejor se adapte a tu momento actual. Todas las sesiones son 100% confidenciales.
          </p>
        </Reveal>

        <div
          ref={trackRef}
          onScroll={updateActiveDot}
          className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-4 lg:gap-8 pt-6 pb-6 px-6 scroll-px-6 lg:pt-0 lg:pb-0 lg:px-0 -mx-5 lg:mx-0 items-stretch [&::-webkit-scrollbar]:hidden no-scrollbar"
        >
          {PLANS.map((plan) => {
            const FeatureIcon = plan.featured ? CheckCircle2 : Check;
            return (
              <Reveal
                key={plan.title}
                className={
                  plan.featured
                    ? 'w-[82vw] max-w-[320px] lg:w-auto lg:max-w-none snap-center shrink-0 lg:shrink order-first lg:order-none relative bg-white rounded-3xl p-5 lg:p-8 border-2 border-terracotta shadow-card lg:-translate-y-4 transition-all duration-300 ease-out hover:-translate-y-1 lg:hover:-translate-y-5 hover:shadow-lg flex flex-col justify-between'
                    : 'w-[82vw] max-w-[320px] lg:w-auto lg:max-w-none snap-center shrink-0 lg:shrink bg-white rounded-3xl p-5 lg:p-8 border border-[#581622]/10 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:border-[#581622]/30 flex flex-col justify-between'
                }
              >
                {plan.featured && plan.featuredTag && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-terracotta text-white text-[11px] font-bold uppercase tracking-[0.16em] px-4 py-1 rounded-full shadow-sm">
                    {plan.featuredTag}
                  </div>
                )}

                <div className="min-w-0">
                  <div
                    className={`flex items-center justify-between gap-2 mb-4 ${
                      plan.featured ? 'mt-1' : ''
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full break-words ${
                        plan.featured
                          ? 'text-terracotta bg-wineTint'
                          : 'text-taupe bg-sand'
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span className="text-xs font-medium text-taupe shrink-0">{plan.duration}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-espresso break-words">
                    {plan.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-taupe mt-2 break-words leading-relaxed">
                    {plan.subtitle}
                  </p>

                  <div
                    className={`my-5 sm:my-6 pt-4 sm:pt-5 border-t ${
                      plan.featured ? 'border-sandDark' : 'border-sandDark/60'
                    }`}
                  >
                    <p
                      className={`text-xs uppercase tracking-wider ${
                        plan.featured ? 'text-terracotta font-semibold' : 'text-taupe font-medium'
                      }`}
                    >
                      {plan.priceLabel}
                    </p>
                    <div className="flex flex-wrap items-baseline gap-1.5 mt-1">
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-espresso">
                        {plan.priceValue}
                      </span>
                      <span className="text-xs text-taupe">{plan.priceUnit}</span>
                    </div>
                  </div>

                  <ul
                    className={`space-y-2.5 sm:space-y-3.5 text-xs sm:text-sm mb-6 sm:mb-8 ${
                      plan.featured ? 'text-espresso' : 'text-espresso/90'
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <FeatureIcon className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                        <span className="break-words">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onWhatsApp(plan.whatsappMessage)}
                  className={
                    plan.featured
                      ? 'w-full py-3.5 sm:py-4 px-5 rounded-full bg-terracotta hover:bg-terracottaDark text-white font-semibold text-sm shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] cursor-pointer'
                      : 'w-full py-3 sm:py-3.5 px-5 rounded-full border-2 border-terracotta text-terracotta hover:bg-terracotta hover:text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] cursor-pointer'
                  }
                >
                  {plan.ctaLabel}
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Puntos indicadores de carrusel en móvil */}
        <div className="flex lg:hidden justify-center items-center gap-2 mt-1" aria-label="Indicadores de planes">
          {PLANS.map((plan, index) => {
            const isActive = activeDot === index;
            return (
              <button
                key={plan.title}
                type="button"
                aria-label={`Ver plan ${index + 1}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => scrollToDot(index)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? 'w-6 bg-terracotta' : 'w-2 bg-sandDark hover:bg-terracottaLight'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
