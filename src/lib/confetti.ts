export const burstConfetti = async () => {
  if (import.meta.env.MODE === "test") {
    return;
  }

  const canvas = document.createElement("canvas");

  try {
    if (!canvas.getContext("2d")) {
      return;
    }
  } catch {
    return;
  }

  try {
    const { default: confetti } = await import("canvas-confetti");
    confetti({
      particleCount: 120,
      spread: 76,
      origin: { y: 0.72 },
      colors: ["#28efff", "#ff3edb", "#ffd166", "#8c5cff"]
    });
  } catch {
    // Confetti is decorative; keep the birthday flow usable if canvas is unavailable.
  }
};
