import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "../data/siteContent";

export function WishStage() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="wish-section" aria-labelledby="wish-title">
      <div className="section-heading">
        <h2 id="wish-title">Birthday Wish Stage</h2>
        <p>Three wishes queued for the encore.</p>
      </div>
      <div className="wish-list">
        {siteContent.wishes.map((wish, index) => (
          <motion.blockquote
            key={wish}
            initial={reduceMotion ? false : { x: index % 2 === 0 ? -22 : 22, opacity: 0 }}
            whileInView={reduceMotion ? undefined : { x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            {wish}
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
