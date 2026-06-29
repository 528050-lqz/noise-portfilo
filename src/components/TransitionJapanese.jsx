import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(1320, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
    setTimeout(() => ctx.close(), 600);
  } catch (e) {}
}

export default function TransitionJapanese({ onComplete }) {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    playChime();
    const t = setTimeout(() => onComplete?.(), 1400);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      {/* Warm wash overlay */}
      <motion.div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #fef5e7 0%, #fde4d0 50%, #fce8e0 100%)" }}
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={{ clipPath: ["circle(0% at 50% 50%)", "circle(75% at 50% 50%)", "circle(75% at 50% 50%)", "circle(0% at 50% 50%)"] }}
        transition={{ duration: 1.3, times: [0, 0.35, 0.7, 1], ease: "easeInOut" }}
      />

      {/* Shoji grid lines */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(180,140,120,0.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180,140,120,0.25) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.7, 0.7, 0] }}
        transition={{ duration: 1.3, times: [0, 0.25, 0.75, 1] }}
      />

      {/* Golden sun circle */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: "180px", height: "180px",
          background: "radial-gradient(circle, rgba(240,200,80,0.5) 0%, rgba(240,180,60,0.2) 40%, transparent 70%)",
          left: "50%", top: "50%", transform: "translate(-50%, -50%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.5, 1.5, 0], opacity: [0, 0.6, 0.6, 0] }}
        transition={{ duration: 1.3, times: [0, 0.4, 0.7, 1], ease: "easeInOut" }}
      />

      {/* Sakura petals falling */}
      {Array.from({ length: 24 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${(i * 19 + 3) % 94}%`, top: "-6%" }}
          initial={{ y: "-10vh", rotate: i * 30, opacity: 0 }}
          animate={{ y: "105vh", rotate: i * 30 + 360, opacity: [0, 0.7, 0.5, 0] }}
          transition={{ duration: 2.2, delay: i * 0.05, ease: "easeIn" }}
        >
          <svg width={12 + (i % 3) * 8} height={12 + (i % 3) * 8} viewBox="0 0 20 20">
            <ellipse cx="10" cy="8" rx="6" ry="4" fill="#f5b8c8" transform="rotate(-25 10 8)" />
            <ellipse cx="10" cy="8" rx="6" ry="4" fill="#f5b8c8" transform="rotate(25 10 8)" />
            <ellipse cx="10" cy="12" rx="4.5" ry="3" fill="#f0a0b0" />
            <circle cx="10" cy="9" r="1.5" fill="#d46080" />
          </svg>
        </motion.div>
      ))}
    </motion.div>
  );
}
