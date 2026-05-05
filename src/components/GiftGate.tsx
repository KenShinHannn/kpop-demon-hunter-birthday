import { motion, useReducedMotion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import { siteContent } from "../data/siteContent";

type GiftGateProps = {
  opening: boolean;
  onOpen: () => void;
};

export function GiftGate({ opening, onOpen }: GiftGateProps) {
  const reduceMotion = useReducedMotion();

  return (
    <main className="gift-gate min-h-screen overflow-hidden bg-ink text-white">
      <div className="gift-background" aria-hidden="true" />
      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-12 text-center">
        <motion.button
          type="button"
          aria-label={siteContent.giftLabel}
          className="gift-button group"
          onClick={onOpen}
          disabled={opening}
          initial={reduceMotion ? false : { y: 18, opacity: 0 }}
          animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
          whileHover={reduceMotion ? undefined : { y: -10, scale: 1.025 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          <span className="gift-stage" aria-hidden="true">
            <span className="gift-lid" />
            <span className="gift-body">
              <Gift className="gift-icon" strokeWidth={1.65} />
              <span className="gift-ribbon-x" />
              <span className="gift-ribbon-y" />
            </span>
            <span className="gift-aura" />
            <span className="gift-spark gift-spark-one" />
            <span className="gift-spark gift-spark-two" />
            <span className="gift-spark gift-spark-three" />
          </span>
          <span className="mt-10 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-100">
            <Sparkles size={18} />
            Open the birthday stage
          </span>
        </motion.button>
      </section>
    </main>
  );
}
