import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

// ── Web Audio: soft meow + paper tear ──
function playCatSounds() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    // ── One gentle meow ──
    const osc = ctx.createOscillator();
    const meowGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(280, ctx.currentTime + 0.2);
    osc.frequency.linearRampToValueAtTime(420, ctx.currentTime + 0.4);
    osc.frequency.linearRampToValueAtTime(180, ctx.currentTime + 0.65);
    meowGain.gain.setValueAtTime(0, ctx.currentTime);
    meowGain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.05);
    meowGain.gain.setValueAtTime(0.07, ctx.currentTime + 0.25);
    meowGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.65);
    osc.connect(meowGain);
    meowGain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.7);

    // ── Paper tear sound ──
    const tear = (delay, duration) => {
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Brown-ish noise with envelope for paper texture
      let last = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02; // low-pass for brown noise
        const env = 1 - Math.abs((i / bufferSize) - 0.5) * 2; // triangular envelope
        data[i] = last * 0.5 * env;
      }

      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1800;

      src.buffer = buffer;
      gain.gain.setValueAtTime(0, ctx.currentTime + delay);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + delay + 0.02);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + delay + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(ctx.currentTime + delay);
    };

    // Two tear sounds, staggered with paw swipes
    tear(0.3, 0.4);
    tear(1.0, 0.55);
  } catch (e) {
    // Audio not available — silent fallback
  }
}

// ── Cat paw SVG ──
function PawSVG({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 80 70" fill="none">
      {/* Main pad */}
      <ellipse cx="40" cy="42" rx="18" ry="14" fill="#f5c4a1" />
      <ellipse cx="40" cy="40" rx="12" ry="9" fill="#f0b896" />
      {/* Toes */}
      <ellipse cx="22" cy="20" rx="7" ry="9" fill="#f5c4a1" transform="rotate(-15 22 20)" />
      <ellipse cx="35" cy="10" rx="6" ry="8" fill="#f5c4a1" transform="rotate(-5 35 10)" />
      <ellipse cx="48" cy="10" rx="6" ry="8" fill="#f5c4a1" transform="rotate(5 48 10)" />
      <ellipse cx="60" cy="20" rx="6" ry="8" fill="#f5c4a1" transform="rotate(15 60 20)" />
      {/* Claws */}
      {[22, 35, 48, 60].map((cx, i) => (
        <path
          key={i}
          d={`M${cx - 1} ${8 + i * 2} Q${cx} 0 ${cx + 1} ${8 + i * 2}`}
          stroke="#ddd"
          strokeWidth="1.5"
          fill="none"
        />
      ))}
    </svg>
  );
}

// ── Scratch mark lines ──
function ScratchMarks() {
  const marks = [
    { x1: "15%", y1: "20%", x2: "45%", y2: "25%", delay: 0.1 },
    { x1: "60%", y1: "35%", x2: "85%", y2: "30%", delay: 0.35 },
    { x1: "10%", y1: "55%", x2: "55%", y2: "48%", delay: 0.6 },
    { x1: "50%", y1: "65%", x2: "80%", y2: "58%", delay: 0.85 },
    { x1: "20%", y1: "80%", x2: "70%", y2: "75%", delay: 1.05 },
  ];

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
      {marks.map((m, i) => (
        <motion.line
          key={i}
          x1={m.x1} y1={m.y1} x2={m.x1} y2={m.y1}
          stroke="rgba(60,30,20,0.4)"
          strokeWidth={1.5 + i * 0.3}
          strokeLinecap="round"
          initial={{ x2: m.x1, y2: m.y1 }}
          animate={{ x2: m.x2, y2: m.y2, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.0, delay: m.delay, ease: "easeOut" }}
        />
      ))}
    </svg>
  );
}

export default function CatScratchTransition({ onComplete }) {
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    playCatSounds();

    const timer = setTimeout(() => {
      onComplete?.();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Dark vignette */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.2, 0.3, 0.85] }}
        transition={{ duration: 2.4, times: [0, 0.3, 0.6, 1] }}
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(20,10,5,0.7) 100%)",
        }}
      />

      {/* Scratch marks */}
      <ScratchMarks />

      {/* Cat paw — swipe 1 */}
      <motion.div
        className="absolute"
        style={{ width: 90, height: 80, top: "15%", left: "-5%" }}
        initial={{ x: "-10%", opacity: 0, rotate: -20 }}
        animate={{ x: ["-5%", "105%"], opacity: [0, 1, 1, 0], rotate: [-20, -15, -10] }}
        transition={{ duration: 0.8, delay: 0.1, ease: "easeInOut" }}
      >
        <PawSVG />
      </motion.div>

      {/* Cat paw — swipe 2 */}
      <motion.div
        className="absolute"
        style={{ width: 80, height: 70, top: "45%", left: "-5%" }}
        initial={{ x: "-10%", opacity: 0, rotate: -10 }}
        animate={{ x: ["-5%", "105%"], opacity: [0, 1, 1, 0], rotate: [-10, -5, 0] }}
        transition={{ duration: 0.75, delay: 0.6, ease: "easeInOut" }}
      >
        <PawSVG />
      </motion.div>

      {/* Cat paw — swipe 3 */}
      <motion.div
        className="absolute"
        style={{ width: 95, height: 85, top: "62%", left: "-5%" }}
        initial={{ x: "-10%", opacity: 0, rotate: -25 }}
        animate={{ x: ["-5%", "105%"], opacity: [0, 1, 1, 0], rotate: [-25, -18, -12] }}
        transition={{ duration: 0.85, delay: 1.1, ease: "easeInOut" }}
      >
        <PawSVG />
      </motion.div>

      {/* Tear rip effect */}
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 0.7, delay: 1.7, ease: [0.7, 0, 0.35, 1] }}
        style={{
          background: "rgba(15,8,5,0.92)",
          backdropFilter: "blur(4px)",
        }}
      />
    </motion.div>
  );
}
