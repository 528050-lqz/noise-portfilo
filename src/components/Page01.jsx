import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { LetterSwapPingPong } from "./LetterSwap.jsx";
import { motion } from "framer-motion";
import CatScratchTransition from "./CatScratchTransition.jsx";

const previews = [
  { src: "./portfolio/07.jpg", w: 156, rot: -2.5, x: "-4%", y: "18%" },
  { src: "./portfolio/13.jpg", w: 140, rot: 3.2, x: "5%", y: "10%" },
  { src: "./portfolio/19.jpg", w: 168, rot: -1.8, x: "-2%", y: "65%" },
  { src: "./portfolio/25.jpg", w: 148, rot: 4.5, x: "6%", y: "55%" },
  { src: "./portfolio/31.jpg", w: 132, rot: -3.8, x: "-6%", y: "42%" },
  { src: "./portfolio/38.jpg", w: 160, rot: 1.5, x: "3%", y: "75%" },
];

export default function Page01() {
  const [scratching, setScratching] = useState(false);
  const navigate = useNavigate();

  const handleVisit = useCallback((e) => {
    e.preventDefault();
    setScratching(true);
  }, []);

  const onScratchComplete = useCallback(() => {
    navigate("/detail/page02");
  }, [navigate]);

  return (
    <main className="w-full my-auto flex flex-col items-center relative min-h-[80vh] justify-center">
      {/* Cat scratch transition overlay */}
      {scratching && <CatScratchTransition onComplete={onScratchComplete} />}

      {/* Floating preview cards */}
      {previews.map((p, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:block"
          style={{ left: p.x, top: p.y, width: `${p.w}px`, transform: `rotate(${p.rot}deg)`, zIndex: 0 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.12, duration: 0.5 }}
        >
          <div className="bg-white/80 shadow-lg p-[6px] pb-[12px] rounded-[4px]">
            <img src={p.src} alt="" className="w-full object-cover rounded-[2px]" style={{ aspectRatio: "3/4" }} />
          </div>
        </motion.div>
      ))}

      {/* Title */}
      <div className="relative max-w-4xl w-full px-4 text-center z-10">
        <h1
          className="glow-title italic text-stone-800 leading-none"
          style={{ fontSize: "clamp(3.5rem, 11vw, 10rem)" }}
        >
          To Be Mindful
        </h1>
      </div>

      {/* VISIT button */}
      <div className="w-full mt-10 flex justify-center relative z-10">
        <button
          onClick={handleVisit}
          className="flex items-center space-x-6 border border-stone-900 rounded-full px-5 py-2 text-xs uppercase font-medium tracking-wider hover:bg-stone-900 hover:text-white transition-colors"
        >
          <LetterSwapPingPong label="VISIT ↗" className="text-xs uppercase font-medium tracking-wider" />
        </button>
      </div>
    </main>
  );
}
