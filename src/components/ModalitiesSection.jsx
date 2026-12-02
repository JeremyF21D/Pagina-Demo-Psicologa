import { Check, CheckCircle2 } from 'lucide-react';
import { PLANS } from '../data/content';
import BlurText from './BlurText';
import Reveal from './Reveal';

export default function ModalitiesSection({ onWhatsApp }) {
  return (
    <section id="modalidades" className="py-12 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-8 lg:mb-16">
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
          <p className="lg:hidden text-[11px] font-medium uppercase tracking-wider text-terracotta mt-3">
            Desliza horizontalmente para ver los planes →
          </p>
        </Reveal>

        <div className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-4 lg:gap-8 pb-4 pt-4 lg:pt-0 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0 items-stretch no-scrollbar">
          {PLANS.map((plan) => {
            const FeatureIcon = plan.featured ? CheckCircle2 : Check;
            return (
              <Reveal
                key={plan.title}
                className={
                  plan.featured
                    ? 'min-w-[85%] sm:min-w-[65%] lg:min-w-0 snap-center shrink-0 lg:shrink order-first lg:order-none relative bg-cream rounded-3xl p-6 sm:p-8 border-2 border-terracotta shadow-card lg:-translate-y-4 flex flex-col justify-between'
                    : 'min-w-[85%] sm:min-w-[65%] lg:min-w-0 snap-center shrink-0 lg:shrink bg-white rounded-3xl p-6 sm:p-8 border border-sandDark shadow-soft flex flex-col justify-between'
                }
              >
                {plan.featured && plan.featuredTag && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-terracotta text-white text-[11px] font-bold uppercase tracking-[0.16em] px-4 py-1 rounded-full shadow-sm whitespace-nowrap">
                    {plan.featuredTag}
                  </div>
                )}

                <div>
                  <div
                    className={`flex items-center justify-between mb-4 ${
                      plan.featured ? 'mt-1' : ''
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                        plan.featured
                          ? 'text-terracotta bg-terracotta/12'
                          : 'text-taupe bg-sand'
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span className="text-xs font-medium text-taupe">{plan.duration}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-espresso">
                    {plan.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-taupe mt-2">{plan.subtitle}</p>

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
                    <div className="flex items-baseline gap-1.5 mt-1">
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
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onWhatsApp(plan.whatsappMessage)}
                  className={
                    plan.featured
                      ? 'w-full py-3.5 sm:py-4 px-6 rounded-full bg-terracotta hover:bg-terracottaDark text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer'
                      : 'w-full py-3 sm:py-3.5 px-6 rounded-full border-2 border-terracotta text-terracotta hover:bg-terracotta hover:text-white font-semibold text-sm transition-all cursor-pointer'
                  }
                >
                  {plan.ctaLabel}
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
