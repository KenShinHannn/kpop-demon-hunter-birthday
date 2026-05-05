let audioContext: AudioContext | null = null;

const getAudioContext = () => {
  const AudioContextConstructor =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioContextConstructor) {
    return null;
  }

  audioContext ??= new AudioContextConstructor();
  return audioContext;
};

export const playSparkle = () => {
  const context = getAudioContext();

  if (!context) {
    return;
  }

  const now = context.currentTime;
  const frequencies = [523.25, 659.25, 987.77];

  frequencies.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, now + index * 0.055);
    gain.gain.setValueAtTime(0.0001, now + index * 0.055);
    gain.gain.exponentialRampToValueAtTime(0.08, now + index * 0.075);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32 + index * 0.055);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now + index * 0.055);
    oscillator.stop(now + 0.38 + index * 0.055);
  });
};
