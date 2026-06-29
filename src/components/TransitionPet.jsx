import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

function playWoof() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(250, ctx.currentTime + 0.15);
    osc.frequency.linearRampToValueAtTime(350, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
    setTimeout(() => ctx.close(), 500);
  } catch (e) {}
}

function PawSVG({ size, opacity }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{ opacity }}>
      <ellipse cx="20" cy="24" rx="10" ry="8" fill="#5a4030" />
      <ellipse cx="10" cy="12" rx="4.5" ry="5.5" fill="#5a4030" />
      <ellipse cx="19" cy="7" rx="4" ry="5" fill="#5a4030" />
      <ellipse cx="28" cy="11" rx="4.5" ry="5.5" fill="#5a4030" />
    </svg>
  );
}

export default function TransitionPet({ onComplete }) {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    playWoof();
    const t = setTimeout(() => onComplete?.(), 1400);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Warm brown wash */}
      <motion.div
        className="absolute inset-0"
        style={{ background: "linear-gradient(160deg, #f5ede0 0%, #ede0d0 50%, #e8d8c8 100%)" }}
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)", "inset(0 0 0% 0)", "inset(100% 0 0 0)"] }}
        transition={{ duration: 1.3, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }}
      />

      {/* Dalmatian spots appearing */}
      {Array.from({ length: 30 }, (_, i) => (
        <motion.div
          key={`s${i}`}
          className="absolute rounded-full"
          style={{
            left: `${(i * 29 + 7) % 92}%`,
            top: `${(i * 17 + 3) % 90}%`,
            width: `${16 + (i * 11) % 55}px`,
            height: `${12 + (i * 9) % 38}px`,
            background: "#2a1a10",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.35, 0.35, 0], scale: [0, 1, 1, 0.6] }}
          transition={{ duration: 1.4, delay: i * 0.015, times: [0, 0.35, 0.7, 1] }}
        />
      ))}

      {/* Paw prints walking diagonally */}
      {Array.from({ length: 16 }, (_, i) => (
        <motion.div
          key={`p${i}`}
          className="absolute"
          style={{
            left: `${-5 + i * 6.5}%`,
            top: `${20 + (i % 3) * 22}%`,
          }}
          initial={{ opacity: 0, scale: 0, rotate: -30 + i * 3 }}
          animate={{ opacity: [0, 0.5, 0.5, 0], scale: [0, 1, 1, 0.4] }}
          transition={{ duration: 1.2, delay: 0.1 + i * 0.07, times: [0, 0.3, 0.65, 1] }}
        >
          <PawSVG size={20 + (i % 3) * 8} opacity={1} />
        </motion.div>
      ))}

      {/* Puppy face silhouette at center */}
      <motion.div
        className="absolute"
        style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.2, 1.2, 0], opacity: [0, 0.3, 0.3, 0] }}
        transition={{ duration: 1.3, delay: 0.15, times: [0, 0.35, 0.65, 1] }}
      >
        <svg width="120" height="100" viewBox="0 0 120 100" style={{ opacity: 0.5 }}>
          <ellipse cx="60" cy="55" rx="45" ry="40" fill="#5a4030" />
          <ellipse cx="38" cy="45" rx="16" ry="22" fill="#5a4030" />
          <ellipse cx="82" cy="45" rx="16" ry="22" fill="#5a4030" />
          <ellipse cx="38" cy="42" rx="11" ry="16" fill="#ede0d0" />
          <ellipse cx="82" cy="42" rx="11" ry="16" fill="#ede0d0" />
          <circle cx="35" cy="38" r="5" fill="#2a1a10" />
          <circle cx="79" cy="38" r="5" fill="#2a1a10" />
          <ellipse cx="60" cy="65" rx="12" ry="8" fill="#3a2210" />
          <path d="M50 75 Q60 82 70 75" stroke="#2a1a10" strokeWidth="2" fill="none" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
