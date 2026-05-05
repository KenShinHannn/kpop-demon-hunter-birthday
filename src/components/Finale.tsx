import { type CSSProperties, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { assetPath, siteContent } from "../data/siteContent";
import { burstConfetti } from "../lib/confetti";
import { playSparkle } from "../lib/sound";

export function Finale() {
  const [celebrated, setCelebrated] = useState(false);
  const reduceMotion = useReducedMotion();
  const finaleArtStyle = {
    "--finale-art-image": `url("${assetPath("images/finale-banner.png")}")`
  } as CSSProperties;

  const handleCelebrate = async () => {
    setCelebrated(true);
    playSparkle();
    await burstConfetti();
  };

  return (
    <section className="finale-section" aria-labelledby="finale-title">
      <div className="finale-art" style={finaleArtStyle} aria-hidden="true" />
      <motion.div
        className="finale-content"
        initial={reduceMotion ? false : { y: 24, opacity: 0 }}
        whileInView={reduceMotion ? undefined : { y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2 id="finale-title">Encore for Devid</h2>
        <p>
          One more burst of stage lights, birthday magic, and main-character energy.
        </p>
        <div className="badge-row" aria-label="Finale badges">
          {siteContent.finalBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <span key={badge.label}>
                <Icon size={16} aria-hidden="true" />
                {badge.label}
              </span>
            );
          })}
        </div>
        <button className="celebrate-button" type="button" onClick={handleCelebrate}>
          <Sparkles size={20} />
          Celebrate Devid
        </button>
        {celebrated ? <p className="celebrated-message">Stage lights unlocked.</p> : null}
      </motion.div>
    </section>
  );
}
