import { MessageCircle, Quote } from 'lucide-react';
import { GALLERY_PHOTOS, SITE_CONFIG } from '../data/content';
import AccordionGallery from './AccordionGallery';
import BlurText from './BlurText';
import Reveal from './Reveal';

export default function GalleryQuoteSection({ onWhatsApp }) {
  return (
    <section className="py-12 lg:py-24 bg-[#F8EEED]/70 border-y border-[#581622]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="mb-10 sm:mb-14">
          <AccordionGallery
            items={GALLERY_PHOTOS}
            defaultIndex={1}
            expandRatio={0.52}
            trigger="hover"
            accentColor="#581622"
            overlayColor="#251216"
            textColor="#FCFAF7"
            height={440}
            gap={12}
            radius={20}
          />
        </Reveal>

        <Reveal className="max-w-3xl mx-auto text-center pt-4">
          <Quote className="w-8 h-8 text-terracotta/50 mx-auto mb-4" />
          <BlurText
            as="blockquote"
            text="“Sanar tu relación contigo mismo es el primer paso para construir el amor que mereces.”"
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="view"
            delay={70}
            stepDuration={0.35}
            blur={10}
            distance={30}
            className="justify-center font-serif italic text-2xl sm:text-3xl lg:text-4xl text-espresso leading-snug"
          />
          <p className="text-xs uppercase tracking-[0.2em] text-terracotta font-semibold mt-4">
            — {SITE_CONFIG.brandName}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={() =>
                onWhatsApp('Hola Joennys, visité tu página web y me gustaría agendar una consulta.')
              }
              className="inline-flex items-center gap-2.5 bg-terracotta hover:bg-terracottaDark text-white font-medium px-8 py-4 rounded-full shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Hablemos por WhatsApp</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
