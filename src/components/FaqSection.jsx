import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/content';
import BlurText from './BlurText';
import Reveal from './Reveal';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="preguntas" className="py-12 lg:py-24 bg-[#FCFAF7]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center mb-8 sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Resuelve tus dudas
          </span>
          <BlurText
            as="h2"
            text="Preguntas Frecuentes"
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="view"
            delay={100}
            stepDuration={0.35}
            blur={10}
            distance={30}
            className="justify-center font-serif text-3xl sm:text-4xl font-semibold text-espresso mt-2"
          />
        </Reveal>

        <Reveal className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-sandDark/80 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-espresso hover:text-terracotta transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-terracotta shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`px-6 text-sm text-taupe leading-relaxed overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-[260px]' : 'max-h-0'
                  }`}
                >
                  <div className="pb-5 pt-1 border-t border-sandDark/40">{faq.answer}</div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
