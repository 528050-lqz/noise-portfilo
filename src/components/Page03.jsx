import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { LetterSwapPingPong } from "./LetterSwap.jsx";
import { motion } from "framer-motion";
import ChatBubble from "./ChatBubble.jsx";
import TransitionPet from "./TransitionPet.jsx";

// A few accent cards orbiting around the main photo
const accents = [
  { src: "./photograph/08.jpg", w: 100, x: "5%", y: "20%", rot: -5 },
  { src: "./photograph/16.jpg", w: 90, x: "82%", y: "15%", rot: 6 },
  { src: "./photograph/24.jpg", w: 105, x: "8%", y: "72%", rot: -3 },
  { src: "./photograph/35.jpg", w: 95, x: "85%", y: "70%", rot: 4 },
  { src: "./photograph/48.jpg", w: 88, x: "78%", y: "45%", rot: -7 },
];

// Dalmatian-style spots — varied sizes, organic shapes, scattered
const spots = Array.from({ length: 55 }, (_, i) => ({
  x: `${(i * 17 + 3) % 94}%`,
  y: `${(i * 23 + 7) % 92}%`,
  w: 18 + (i * 13) % 70,
  h: 14 + (i * 11) % 50,
  rot: (i * 7) % 360,
  rx: 30 + (i * 9) % 50,
  ry: 25 + (i * 7) % 45,
  opacity: 0.07 + (i % 8) * 0.02,
}));

export default function Page03() {
  const [chatOpen, setChatOpen] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const navigate = useNavigate();

  const handleVisit = useCallback((e) => {
    e.preventDefault();
    setShowTransition(true);
  }, []);

  const onTransitionDone = useCallback(() => {
    navigate("/detail/page03");
  }, [navigate]);

  return (
    <>
      {showTransition && <TransitionPet onComplete={onTransitionDone} />}
      <main className="w-full my-auto flex flex-col items-center relative min-h-[80vh] justify-center overflow-hidden">
      {/* Dalmatian spots background */}
      {spots.map((s, i) => (
        <svg
          key={`spot${i}`}
          className="absolute pointer-events-none"
          style={{ left: s.x, top: s.y, width: `${s.w}px`, height: `${s.h}px`, transform: `rotate(${s.rot}deg)`, opacity: s.opacity, zIndex: 0 }}
          viewBox="0 0 100 80"
        >
          <ellipse cx="50" cy="40" rx={s.rx} ry={s.ry} fill="#1a1410" />
          {i % 3 === 0 && <ellipse cx="42" cy="35" rx={s.rx * 0.5} ry={s.ry * 0.4} fill="#2a2018" />}
        </svg>
      ))}

      {/* Accent cards */}
      {accents.map((c, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:block"
          style={{ left: c.x, top: c.y, width: `${c.w}px`, transform: `rotate(${c.rot}deg)`, zIndex: 1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
        >
          <div className="bg-white/85 shadow-md p-[4px] pb-[8px] rounded-[4px]">
            <img src={c.src} alt="" className="w-full object-cover rounded-[2px]" style={{ aspectRatio: "3/4" }} />
          </div>
        </motion.div>
      ))}

      {/* Main featured photo — the two-person photo */}
      <motion.div
        className="relative z-10 mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="bg-white shadow-xl p-[10px] pb-[18px] rounded-[6px]"
          style={{ width: "clamp(200px, 36vw, 340px)" }}
        >
          <img
            src="./photograph/01.jpg"
            alt=""
            className="w-full object-cover rounded-[3px]"
            style={{ aspectRatio: "3/4" }}
          />
        </div>
      </motion.div>

      {/* Title */}
      <div className="relative max-w-4xl w-full px-4 text-center z-10">
        <h1
          className="glow-title italic text-stone-800 leading-none"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          Fall For
        </h1>
      </div>

      {/* VISIT button */}
      <div className="w-full mt-10 flex justify-center relative z-10">
        <button
          onClick={handleVisit}
          className="flex items-center space-x-6 border border-stone-900 rounded-full px-5 py-2 text-xs uppercase font-medium tracking-wider hover:bg-stone-900 hover:text-white transition-colors cursor-pointer"
        >
          <LetterSwapPingPong label="VISIT ↗" className="text-xs uppercase font-medium tracking-wider" />
        </button>
      </div>

      {/* Bunny chat trigger — bottom-left */}
      <button
        onClick={() => setChatOpen(true)}
        className="absolute bottom-6 left-6 z-20 w-14 h-14 rounded-full overflow-hidden border-2 border-white/80 shadow-lg hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
      >
        <img src="/chat-avatar.jpg" alt="" className="w-full h-full object-cover" />
      </button>

      <ChatBubble open={chatOpen} onClose={() => setChatOpen(false)} />
    </main>
    </>
  );
}
