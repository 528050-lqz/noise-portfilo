import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { LetterSwapPingPong } from "./LetterSwap.jsx";
import TransitionJapanese from "./TransitionJapanese.jsx";

// Orbit photos — 12 cards on outer ring + 8 on inner ring
const outerCards = [
  { src: "./illustration/01.jpg", angle: 0 },
  { src: "./illustration/04.jpg", angle: 30 },
  { src: "./illustration/08.jpg", angle: 60 },
  { src: "./illustration/10.jpg", angle: 90 },
  { src: "./illustration/13.jpg", angle: 120 },
  { src: "./illustration/16.jpg", angle: 150 },
  { src: "./illustration/19.jpg", angle: 180 },
  { src: "./illustration/21.jpg", angle: 210 },
  { src: "./illustration/23.jpg", angle: 240 },
  { src: "./illustration/25.jpg", angle: 270 },
  { src: "./illustration/27.jpg", angle: 300 },
  { src: "./illustration/29.jpg", angle: 330 },
];
const innerCards = [
  { src: "./illustration/02.jpg", angle: 15 },
  { src: "./illustration/06.jpg", angle: 75 },
  { src: "./illustration/11.jpg", angle: 135 },
  { src: "./illustration/15.jpg", angle: 195 },
  { src: "./illustration/20.jpg", angle: 255 },
  { src: "./illustration/26.jpg", angle: 315 },
];

const CARD_W = 88;

function OrbitCard({ src, delay, rx, ry, cardW, speed, reverse }) {
  const animName = reverse ? "orbitEllipseRev" : "orbitEllipse";
  return (
    <div
      className="absolute"
      style={{
        width: `${cardW}px`,
        offsetPath: `ellipse(${rx}px ${ry}px at 50% 50%)`,
        offsetRotate: "0deg",
        animation: `${animName} ${Math.abs(speed)}s linear ${delay}s infinite`,
        left: 0, top: 0,
      }}
    >
      <div className="bg-white/85 shadow-md p-[4px] pb-[8px] rounded-[4px]">
        <img
          src={src}
          alt=""
          className="w-full object-cover rounded-[2px]"
          style={{ aspectRatio: "3/4" }}
        />
      </div>
    </div>
  );
}

export default function Page02() {
  const [showTransition, setShowTransition] = useState(false);
  const navigate = useNavigate();

  const handleVisit = useCallback((e) => {
    e.preventDefault();
    setShowTransition(true);
  }, []);

  const onTransitionDone = useCallback(() => {
    navigate("/detail/page01");
  }, [navigate]);

  return (
    <>
      {showTransition && <TransitionJapanese onComplete={onTransitionDone} />}
      <main className="w-full my-auto flex flex-col items-center relative min-h-[80vh] justify-center overflow-hidden">
      <style>{`
        @keyframes orbitEllipse {
          from { offset-distance: 0%; }
          to   { offset-distance: 100%; }
        }
        @keyframes orbitEllipseRev {
          from { offset-distance: 100%; }
          to   { offset-distance: 0%; }
        }
      `}</style>

      {/* Outer ring — elliptical self-orbit, centered on title */}
      <div
        className="absolute"
        style={{
          width: 420 * 2 + CARD_W,
          height: 180 * 2 + CARD_W,
          left: "50%", top: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {outerCards.map((c, i) => (
          <OrbitCard key={`o${i}`} src={c.src} delay={-i * (32 / outerCards.length)} rx={420} ry={180} cardW={CARD_W} speed={32} />
        ))}
      </div>

      {/* Inner ring — elliptical self-orbit, reverse */}
      <div
        className="absolute"
        style={{
          width: 300 * 2 + 70,
          height: 120 * 2 + 70,
          left: "50%", top: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {innerCards.map((c, i) => (
          <OrbitCard key={`i${i}`} src={c.src} delay={-i * (24 / innerCards.length)} rx={300} ry={120} cardW={70} speed={24} reverse />
        ))}
      </div>

      {/* Title */}
      <div className="relative max-w-4xl w-full px-4 text-center z-10">
        <h1
          className="glow-title italic text-stone-800 leading-none"
          style={{ fontSize: "clamp(3.5rem, 11vw, 10rem)" }}
        >
          Follow Your Heart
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
    </main>
    </>
  );
}
