import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "../data/siteContent";
import { ArtCrop } from "./ArtCrop";

export function NeonGallery() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="gallery-section" aria-label="Neon memory gallery">
      <div className="section-heading">
        <h2>Neon Memory Gallery</h2>
        <p>Hover each frame for a stage-light pulse and caption reveal.</p>
      </div>
      <div className="gallery-grid">
        {siteContent.gallery.map((item, index) => (
          <motion.article
            className="gallery-card group"
            key={item.id}
            initial={reduceMotion ? false : { y: 24, opacity: 0 }}
            whileInView={reduceMotion ? undefined : { y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.08, duration: 0.5 }}
          >
            <ArtCrop src={item.src} alt={item.alt} position={item.position} />
            <div className="gallery-overlay">
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
