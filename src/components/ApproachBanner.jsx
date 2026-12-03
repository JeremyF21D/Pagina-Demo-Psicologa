import BlurText from './BlurText';
import Reveal from './Reveal';

export default function ApproachBanner() {
  return (
    <section className="relative overflow-hidden bg-[#581622] text-[#FCFAF7] py-12 md:py-16 px-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(197, 155, 109, 0.14) 0%, rgba(88, 22, 34, 0) 65%)',
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <Reveal className="space-y-5">
          <BlurText
            as="blockquote"
            text="«Tu sexualidad y tus vínculos merecen un espacio libre de tabúes, culpas ni juicios.»"
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="view"
            delay={70}
            stepDuration={0.35}
            blur={10}
            distance={20}
            className="justify-center font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#FCFAF7] leading-snug"
          />

          <div className="w-16 h-px bg-[#C59B6D] mx-auto" />

          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C59B6D] font-semibold">
            — Joennys Travez, Psicóloga &amp; Sexóloga
          </p>
        </Reveal>
      </div>
    </section>
  );
}
