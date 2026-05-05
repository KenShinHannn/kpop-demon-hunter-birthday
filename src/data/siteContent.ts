import {
  Cake,
  Flame,
  Gem,
  Gift,
  Mic2,
  Shield,
  Sparkles,
  Swords,
  Trophy
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ArtCrop = {
  id: string;
  src: string;
  position: string;
  alt: string;
};

export type GalleryItem = ArtCrop & {
  title: string;
  caption: string;
};

export type ProfileStat = {
  label: string;
  value: string;
  icon: LucideIcon;
};

export const assetPath = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const siteContent = {
  title: "Happy Birthday Devid Seaman",
  giftLabel: "Open Devid's gift",
  carousel: [
    {
      id: "portrait-1",
      src: assetPath("images/devid-carousel-01.png"),
      position: "50% 50%",
      alt: "Devid birthday portrait on a neon K-pop stage"
    },
    {
      id: "portrait-2",
      src: assetPath("images/devid-carousel-02.png"),
      position: "50% 50%",
      alt: "Devid birthday portrait with golden stage lights"
    },
    {
      id: "portrait-3",
      src: assetPath("images/devid-carousel-03.png"),
      position: "50% 50%",
      alt: "Devid birthday portrait with cyan and violet concert lights"
    }
  ] satisfies ArtCrop[],
  stats: [
    { label: "Stage Aura", value: "999%", icon: Mic2 },
    { label: "Demon Slayer Level", value: "Legend", icon: Swords },
    { label: "Birthday Power", value: "MAX", icon: Cake },
    { label: "Lucky Charm", value: "Neon Gold", icon: Gem }
  ] satisfies ProfileStat[],
  gallery: [
    {
      id: "stage",
      src: assetPath("images/gift-box-neon.png"),
      position: "50% 50%",
      alt: "Neon birthday gift box on a concert stage",
      title: "Gift Gate",
      caption: "A locked stage box waiting for the birthday headliner."
    },
    {
      id: "hunter-card",
      src: assetPath("images/gallery-hunter-card.png"),
      position: "50% 50%",
      alt: "Original fantasy idol hunter photocard poster",
      title: "Hunter Card",
      caption: "A limited birthday card charged with spotlight energy."
    },
    {
      id: "portal",
      src: assetPath("images/gallery-birthday-portal.png"),
      position: "50% 50%",
      alt: "Birthday portal with candles and glowing runes",
      title: "Wish Portal",
      caption: "Every candle opens another encore for Devid."
    }
  ] satisfies GalleryItem[],
  wishes: [
    "May your next era be louder, brighter, and wildly unforgettable.",
    "May every spotlight find you exactly when you are ready for it.",
    "May your birthday power stay fully charged all year."
  ],
  finalBadges: [
    { label: "Encore Ready", icon: Trophy },
    { label: "Aura Shielded", icon: Shield },
    { label: "Spark Mode", icon: Sparkles },
    { label: "Flame Sync", icon: Flame },
    { label: "Gift Opened", icon: Gift }
  ]
};
