import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { siteContent } from "../data/siteContent";
import { ArtCrop } from "./ArtCrop";

export function HeroCarousel() {
  const reduceMotion = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "center", loop: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi || reduceMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => emblaApi.scrollNext(), 4200);
    return () => window.clearInterval(timer);
  }, [emblaApi, reduceMotion]);

  return (
    <section className="hero-section">
      <div className="hero-copy">
        <motion.h1
          initial={reduceMotion ? false : { y: 24, opacity: 0 }}
          animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
          transition={{ duration: 0.72, ease: "easeOut" }}
        >
          {siteContent.title}
        </motion.h1>
        <motion.p
          initial={reduceMotion ? false : { y: 16, opacity: 0 }}
          animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.62, ease: "easeOut" }}
        >
          Tonight the birthday stage opens in neon, gold, and hunter-level sparkle.
        </motion.p>
      </div>

      <motion.div
        className="carousel-shell"
        role="region"
        aria-label="Devid photo carousel"
        initial={reduceMotion ? false : { scale: 0.96, opacity: 0 }}
        animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
        transition={{ delay: 0.18, duration: 0.7, ease: "easeOut" }}
      >
        <div className="carousel-viewport" ref={emblaRef}>
          <div className="carousel-track">
            {siteContent.carousel.map((image) => (
              <article className="carousel-slide" key={image.id}>
                <ArtCrop src={image.src} alt={image.alt} position={image.position} />
                <div className="slide-shine" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
        <button className="carousel-control left-4" type="button" aria-label="Previous portrait" onClick={scrollPrev}>
          <ChevronLeft size={22} />
        </button>
        <button className="carousel-control right-4" type="button" aria-label="Next portrait" onClick={scrollNext}>
          <ChevronRight size={22} />
        </button>
        <div className="carousel-caption">
          <Sparkles size={18} />
          Devid's birthday era: unlocked
        </div>
      </motion.div>
    </section>
  );
}
