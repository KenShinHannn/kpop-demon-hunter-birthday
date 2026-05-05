import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "../data/siteContent";

export function HunterProfile() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="profile-section" aria-labelledby="profile-title">
      <div className="section-heading">
        <h2 id="profile-title">Birthday Hunter Profile</h2>
        <p>Concert-ready stats for the main character of the night.</p>
      </div>
      <div className="profile-grid">
        {siteContent.stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.article
              className="stat-card"
              key={stat.label}
              initial={reduceMotion ? false : { y: 18, opacity: 0 }}
              whileInView={reduceMotion ? undefined : { y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.06, duration: 0.42 }}
            >
              <Icon size={24} aria-hidden="true" />
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
