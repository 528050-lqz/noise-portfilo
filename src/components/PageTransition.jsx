import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Sakura petal for Japanese transition
function SakuraPetal({ delay, x, size, rot }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: "-5%", width: size, height: size }}
      initial={{ y: "-10vh", rotate: rot, opacity: 0 }}
      animate={{ y: "105vh", rotate: rot + 180, opacity: [0, 0.8, 0.6, 0] }}
      transition={{ duration: 2.5, delay, ease: "easeIn" }}
    >
      <svg viewBox="0 0 20 20" width={size} height={size}>
        <ellipse cx="10" cy="8" rx="6" ry="4" fill="#f8c8d8" transform="rotate(-30 10 8)" />
        <ellipse cx="10" cy="8" rx="6" ry="4" fill="#f8c8d8" transform="rotate(30 10 8)" />
        <ellipse cx="10" cy="12" rx="5" ry="3" fill="#f0a8b8" transform="rotate(0 10 12)" />
        <circle cx="10" cy="9" r="1.5" fill="#d46080" />
      </svg>
    </motion.div>
  );
}

// Paw print for dog transition
function PawPrint({ delay, x, y, size, rot }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 0.6, 0.4, 0], scale: [0, 1, 1, 0.5] }}
      transition={{ duration: 1.2, delay, ease: "easeOut" }}
    >
      <svg viewBox="0 0 40 40" width={size} height={size} style={{ transform: `rotate(${rot}deg)` }}>
        <ellipse cx="20" cy="24" rx="10" ry="8" fill="#5a4a38" opacity="0.5" />
        <ellipse cx="12" cy="12" rx="4.5" ry="5.5" fill="#5a4a38" opacity="0.5" />
        <ellipse cx="20" cy="8" rx="4" ry="5" fill="#5a4a38" opacity="0.5" />
        <ellipse cx="28" cy="12" rx="4.5" ry="5.5" fill="#5a4a38" opacity="0.5" />
      </svg>
    </motion.div>
  );
}

export default function PageTransition({ from, to, onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Determine transition type
  const pair = `${Math.min(from, to)}-${Math.max(from, to)}`;
  const isJapanese = pair === "0-1";
  const isDog = pair === "1-2";

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 pointer-events-none overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {isJapanese && (
          <>
            {/* Shoji panels */}
            <motion.div
              className="absolute inset-y-0 left-0 bg-[#f0d8d0]"
              initial={{ width: "0%" }}
              animate={{ width: ["0%", "52%", "52%", "0%"] }}
              transition={{ duration: 1.1, times: [0, 0.35, 0.65, 1], ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-y-0 right-0 bg-[#f0d8d0]"
              initial={{ width: "0%" }}
              animate={{ width: ["0%", "52%", "52%", "0%"] }}
              transition={{ duration: 1.1, times: [0, 0.35, 0.65, 1], ease: "easeInOut" }}
            />
            {/* Grid pattern on panels */}
            <motion.div
              className="absolute inset-0"
              style={{
                backgroundImage: "linear-gradient(rgba(180,140,130,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(180,140,130,0.3) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0.5, 0] }}
              transition={{ duration: 1.1, times: [0, 0.2, 0.75, 1] }}
            />
            {/* Falling sakura */}
            {Array.from({ length: 18 }, (_, i) => (
              <SakuraPetal
                key={i}
                delay={i * 0.08}
                x={5 + (i * 19) % 90}
                size={14 + (i % 3) * 8}
                rot={(i * 40) % 360}
              />
            ))}
          </>
        )}

        {isDog && (
          <>
            {/* Dark overlay with paw prints */}
            <motion.div
              className="absolute inset-0 bg-[#3a3028]"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.55, 0.55, 0] }}
              transition={{ duration: 1.1, times: [0, 0.3, 0.7, 1] }}
            />
            {/* Dalmatian spots */}
            {Array.from({ length: 20 }, (_, i) => (
              <motion.div
                key={`spot${i}`}
                className="absolute rounded-full bg-[#1a1410]"
                style={{
                  left: `${(i * 23 + 5) % 92}%`,
                  top: `${(i * 19 + 3) % 90}%`,
                  width: `${20 + (i * 11) % 60}px`,
                  height: `${15 + (i * 9) % 40}px`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 0.3, 0.3, 0], scale: [0, 1, 1, 0.8] }}
                transition={{ duration: 1.2, delay: i * 0.02, times: [0, 0.4, 0.7, 1] }}
              />
            ))}
            {/* Paw prints walking across */}
            {Array.from({ length: 14 }, (_, i) => (
              <PawPrint
                key={`paw${i}`}
                delay={i * 0.08}
                x={-5 + (i * 8)}
                y={35 + (i % 3) * 20}
                size={22 + (i % 3) * 8}
                rot={(i * 25) % 40 - 20}
              />
            ))}
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
