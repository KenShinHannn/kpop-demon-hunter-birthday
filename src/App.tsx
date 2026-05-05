import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Finale } from "./components/Finale";
import { GiftGate } from "./components/GiftGate";
import { HeroCarousel } from "./components/HeroCarousel";
import { HunterProfile } from "./components/HunterProfile";
import { NeonGallery } from "./components/NeonGallery";
import { WishStage } from "./components/WishStage";
import { playSparkle } from "./lib/sound";

function LandingPage() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      className="site-shell min-h-screen overflow-hidden bg-ink text-white"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={reduceMotion ? undefined : { opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <div className="site-background" aria-hidden="true" />
      <HeroCarousel />
      <HunterProfile />
      <NeonGallery />
      <WishStage />
      <Finale />
    </motion.main>
  );
}

export default function App() {
  const [stage, setStage] = useState<"gift" | "landing">("gift");
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    setOpening(true);
    playSparkle();
    window.setTimeout(() => setStage("landing"), 560);
  };

  return (
    <>
      {stage === "gift" ? (
        <motion.div
          key="gift"
          animate={opening ? { opacity: 0, scale: 1.06, filter: "blur(10px)" } : { opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <GiftGate opening={opening} onOpen={handleOpen} />
        </motion.div>
      ) : (
        <LandingPage key="landing" />
      )}
    </>
  );
}
