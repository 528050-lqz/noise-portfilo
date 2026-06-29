import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Page01 from "./components/Page01.jsx";
import Page02 from "./components/Page02.jsx";
import Page03 from "./components/Page03.jsx";
import { ImageTrail } from "./components/ImageTrail.jsx";
import Gate from "./components/Gate.jsx";
import PageTransition from "./components/PageTransition.jsx";

const PAGES = [Page01, Page02, Page03];
const PAGE_IMAGES = [
  "./portfolio/01.jpg",
  "./illustration/01.jpg",
  "./photograph/01.jpg",
];

// Trail images — only ~8 lightweight samples per page to avoid DOM bloat
const PAGE_IMG_COUNTS = [45, 29, 74]; // total images per category
const PAGE_IMG_DIRS = ["portfolio", "illustration", "photograph"];
const TRAIL_SAMPLE_SIZE = 12;

function buildTrailImages(dir, total) {
  const step = Math.max(1, Math.floor(total / TRAIL_SAMPLE_SIZE));
  return Array.from({ length: TRAIL_SAMPLE_SIZE }, (_, i) =>
    `./${dir}/${String(Math.min(i * step + 1, total)).padStart(2, "0")}.jpg`
  );
}

const PAGE_TRAIL_IMAGES = PAGE_IMG_DIRS.map((dir, i) =>
  buildTrailImages(dir, PAGE_IMG_COUNTS[i])
);

// Color config per page
const PAGE_COLORS = [
  {
    color1: [245, 196, 128],
    color2: [208, 114, 137],
    backgroundColor: "#f0cad7",
  },
  {
    color1: [255, 182, 193],
    color2: [255, 218, 185],
    backgroundColor: "#fff5f5",
  },
  {
    color1: [24, 93, 87],
    color2: [176, 196, 222],
    backgroundColor: "#f5f7fa",
  },
];

const TRANSITION_DURATION = 0.8;
const SCROLL_THRESHOLD = 100;
const SCROLL_COOLDOWN = 500;

const pageVariants = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -50 },
};

export default function App() {
  const [searchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get("page") || "0", 10);
  const [unlocked, setUnlocked] = useState(false);
  const [page, setPage] = useState(
    Math.min(Math.max(initialPage, 0), PAGES.length - 1),
  );
  const [direction, setDirection] = useState(0); // 1: next, -1: prev
  const [transitioning, setTransitioning] = useState(false);
  const [transitionFrom, setTransitionFrom] = useState(0);
  const [transitionTo, setTransitionTo] = useState(0);
  const total = PAGES.length;
  const isTransitioning = useRef(false);
  const lastScrollTime = useRef(0);
  const accumulatedDelta = useRef(0);

  const goNext = () => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;
    setDirection(1);
    setTransitionFrom(page);
    setTransitionTo((page + 1) % total);
    setTransitioning(true);
    setTimeout(() => {
      setPage((p) => (p + 1) % total);
    }, 500);
    setTimeout(() => {
      isTransitioning.current = false;
    }, TRANSITION_DURATION * 1000);
  };

  const goPrev = () => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;
    setDirection(-1);
    setTransitionFrom(page);
    setTransitionTo((page - 1 + total) % total);
    setTransitioning(true);
    setTimeout(() => {
      setPage((p) => (p - 1 + total) % total);
    }, 500);
    setTimeout(() => {
      isTransitioning.current = false;
    }, TRANSITION_DURATION * 1000);
  };

  useEffect(() => {
    const handleWheel = (e) => {
      const now = Date.now();

      // Skip scroll during transition or cooldown
      if (
        isTransitioning.current ||
        now - lastScrollTime.current < SCROLL_COOLDOWN
      ) {
        return;
      }

      // Accumulate scroll delta
      accumulatedDelta.current += e.deltaY;

      // Check if threshold reached
      if (accumulatedDelta.current > SCROLL_THRESHOLD) {
        accumulatedDelta.current = 0;
        lastScrollTime.current = now;
        goNext();
      } else if (accumulatedDelta.current < -SCROLL_THRESHOLD) {
        accumulatedDelta.current = 0;
        lastScrollTime.current = now;
        goPrev();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const CurrentPage = PAGES[page];
  const currentColors = PAGE_COLORS[page];

  return (
    <>
      <Gate onUnlock={() => setUnlocked(true)} />

      {unlocked && transitioning && (
        <PageTransition
          from={transitionFrom}
          to={transitionTo}
          onComplete={() => setTransitioning(false)}
        />
      )}

      {unlocked && (
      <div
        className="relative z-10 w-full min-h-screen overflow-x-hidden overflow-y-hidden select-none font-sans"
        style={{ fontFamily: '"Inter", sans-serif', color: "#1c1917" }}
      >
        {/* Anime warm wallpaper — page 0 only */}
        {page === 0 && (
          <div className="fixed inset-0 z-0 pointer-events-none">
            {/* Warm gradient base */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(160deg, #fef7f0 0%, #fce4d6 25%, #f8d8e6 50%, #fde9e0 75%, #fef5ec 100%)",
              }}
            />
            {/* Soft cloud-like blobs — static */}
            <div
              className="absolute w-[60vw] h-[60vw] rounded-full opacity-20"
              style={{
                background: "radial-gradient(circle, #f8b4c8 0%, transparent 70%)",
                top: "-10%", left: "-15%",
                filter: "blur(60px)",
              }}
            />
            <div
              className="absolute w-[50vw] h-[50vw] rounded-full opacity-15"
              style={{
                background: "radial-gradient(circle, #ffd4a8 0%, transparent 70%)",
                bottom: "-5%", right: "-10%",
                filter: "blur(80px)",
              }}
            />
            <div
              className="absolute w-[40vw] h-[40vw] rounded-full opacity-10"
              style={{
                background: "radial-gradient(circle, #c8b8f0 0%, transparent 70%)",
                top: "40%", right: "20%",
                filter: "blur(100px)",
              }}
            />

            {/* Cartoon peony flowers — high density */}
            {(() => {
              const positions = [
                { x: "4%", y: "8%", s: 55, r: 10 },
                { x: "18%", y: "3%", s: 42, r: -8 },
                { x: "35%", y: "10%", s: 62, r: 15 },
                { x: "55%", y: "5%", s: 38, r: -12 },
                { x: "72%", y: "12%", s: 50, r: 6 },
                { x: "88%", y: "4%", s: 44, r: -16 },
                { x: "6%", y: "28%", s: 48, r: -5 },
                { x: "22%", y: "35%", s: 60, r: 18 },
                { x: "42%", y: "25%", s: 36, r: -10 },
                { x: "60%", y: "32%", s: 54, r: 8 },
                { x: "78%", y: "22%", s: 40, r: -14 },
                { x: "90%", y: "30%", s: 46, r: 12 },
                { x: "10%", y: "52%", s: 58, r: -6 },
                { x: "28%", y: "48%", s: 42, r: 14 },
                { x: "48%", y: "58%", s: 52, r: -18 },
                { x: "65%", y: "50%", s: 38, r: 8 },
                { x: "82%", y: "55%", s: 56, r: -8 },
                { x: "15%", y: "72%", s: 44, r: 10 },
                { x: "35%", y: "68%", s: 60, r: -12 },
                { x: "55%", y: "75%", s: 40, r: 16 },
                { x: "70%", y: "65%", s: 50, r: -6 },
                { x: "85%", y: "78%", s: 36, r: 10 },
                { x: "8%", y: "88%", s: 48, r: -14 },
                { x: "25%", y: "85%", s: 54, r: 6 },
                { x: "45%", y: "92%", s: 42, r: -10 },
                { x: "62%", y: "88%", s: 58, r: 12 },
                { x: "80%", y: "92%", s: 34, r: -6 },
              ];
              return positions.map((p, i) => (
                <svg
                  key={`peony${i}`}
                  className="absolute"
                  style={{ left: p.x, top: p.y, width: `${p.s}px`, height: `${p.s}px`, transform: `rotate(${p.r}deg)`, opacity: 0.22 + (i % 4) * 0.04 }}
                  viewBox="0 0 60 60"
                >
                  {/* Outer petals */}
                  {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, j) => (
                    <ellipse key={j} cx="28" cy="20" rx="6" ry="11" fill="#f5a0c0" transform={`rotate(${a} 30 30)`} />
                  ))}
                  {/* Inner petals */}
                  {[20, 60, 100, 140, 180, 220, 260, 300, 340].map((a, j) => (
                    <ellipse key={`i${j}`} cx="26" cy="24" rx="5" ry="9" fill="#f088b0" transform={`rotate(${a} 30 30)`} />
                  ))}
                  {/* Core */}
                  <circle cx="30" cy="30" r="7" fill="#e87098" />
                  <circle cx="29" cy="29" r="3" fill="#fce898" />
                  <circle cx="29" cy="29" r="1.5" fill="#f5c840" />
                </svg>
              ));
            })()}

            {/* Grid texture */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>
        )}

        {/* Warm yellow wallpaper — page 1 only */}
        {page === 1 && (
          <div className="fixed inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0" style={{ background: "linear-gradient(165deg, #fff9ed 0%, #fff3d6 30%, #fef0c8 60%, #fef7e0 100%)" }} />
            <div className="absolute w-[60vw] h-[60vw] rounded-full opacity-[0.14]" style={{ background: "radial-gradient(circle, #f5d060 0%, transparent 70%)", top: "-8%", right: "-12%", filter: "blur(50px)" }} />
            <div className="absolute w-[50vw] h-[50vw] rounded-full opacity-[0.10]" style={{ background: "radial-gradient(circle, #f0c840 0%, transparent 70%)", bottom: "-5%", left: "-10%", filter: "blur(60px)" }} />
            <div className="absolute w-[40vw] h-[40vw] rounded-full opacity-[0.08]" style={{ background: "radial-gradient(circle, #e8b830 0%, transparent 70%)", top: "50%", left: "40%", filter: "blur(70px)" }} />
            {/* Yellow torii gates */}
            <svg className="absolute opacity-[0.10]" style={{ bottom: "6%", left: "4%", width: "110px", height: "150px" }} viewBox="0 0 120 160">
              <rect x="16" y="30" width="6" height="130" rx="2" fill="#d4a030" /><rect x="98" y="30" width="6" height="130" rx="2" fill="#d4a030" /><rect x="6" y="22" width="108" height="10" rx="3" fill="#c89028" /><path d="M4 22 Q60 32 116 22 L116 12 Q60 22 4 12 Z" fill="#b88020" /><rect x="12" y="62" width="96" height="6" rx="2" fill="#d4a030" />
            </svg>
            <svg className="absolute opacity-[0.08]" style={{ bottom: "10%", left: "28%", width: "80px", height: "110px" }} viewBox="0 0 90 120">
              <rect x="12" y="22" width="5" height="98" rx="2" fill="#d4a030" /><rect x="73" y="22" width="5" height="98" rx="2" fill="#d4a030" /><rect x="4" y="16" width="82" height="8" rx="3" fill="#c89028" /><path d="M3 16 Q45 24 87 16 L87 8 Q45 16 3 8 Z" fill="#b88020" /><rect x="10" y="48" width="70" height="5" rx="2" fill="#d4a030" />
            </svg>
            <svg className="absolute opacity-[0.07]" style={{ bottom: "4%", right: "8%", width: "130px", height: "170px" }} viewBox="0 0 140 180">
              <rect x="20" y="34" width="7" height="146" rx="2" fill="#d4a030" /><rect x="113" y="34" width="7" height="146" rx="2" fill="#d4a030" /><rect x="8" y="24" width="124" height="12" rx="3" fill="#c89028" /><path d="M5 24 Q70 36 135 24 L135 12 Q70 24 5 12 Z" fill="#b88020" /><rect x="16" y="72" width="108" height="7" rx="2" fill="#d4a030" />
            </svg>
            {/* Floating yellow flowers */}
            {Array.from({ length: 22 }, (_, i) => (
              <div
                key={`fly${i}`}
                className="absolute pointer-events-none"
                style={{
                  left: `${5 + (i * 17) % 90}%`,
                  top: `${3 + (i * 13) % 88}%`,
                  animation: `flowerFloat ${4 + (i % 3) * 2}s ${(i * 1.7) % 8}s ease-in-out infinite`,
                }}
              >
                <svg width={16 + (i % 4) * 6} height={16 + (i % 4) * 6} viewBox="0 0 40 40" style={{ opacity: 0.12 + (i % 5) * 0.04 }}>
                  {[0, 72, 144, 216, 288].map((a, j) => (
                    <ellipse key={j} cx="20" cy="14" rx="6" ry="10" fill="#f5c842" transform={`rotate(${a} 20 20)`} />
                  ))}
                  <circle cx="20" cy="20" r="5" fill="#e8a820" />
                </svg>
              </div>
            ))}
          </div>
        )}

        <style>{`
          @keyframes flowerFloat {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            33%  { transform: translateY(-12px) rotate(15deg); }
            66%  { transform: translateY(6px) rotate(-10deg); }
          }
        `}</style>

        {/* Photography darkroom wallpaper — page 2 only */}
        {page === 2 && (
          <div className="fixed inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0" style={{ background: "linear-gradient(175deg, #f7f5f2 0%, #ece8e0 30%, #f0ebe4 60%, #f5f3ef 100%)" }} />
            <div className="absolute w-[50vw] h-[50vw] rounded-full opacity-[0.10]" style={{ background: "radial-gradient(circle, #d0c8b8 0%, transparent 70%)", top: "-5%", left: "-5%", filter: "blur(50px)" }} />
            <div className="absolute w-[40vw] h-[40vw] rounded-full opacity-[0.08]" style={{ background: "radial-gradient(circle, #c8c0b0 0%, transparent 70%)", bottom: "-3%", right: "-8%", filter: "blur(60px)" }} />
            {/* Film grain */}
            <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.3) 1px, transparent 1px)", backgroundSize: "3px 3px" }} />
          </div>
        )}

        {/* Image Trail */}
        <ImageTrail
          rotationRange={20}
          interval={80}
          animationSequence={[
            [{ scale: 1.3 }, { duration: 0.15, ease: "circOut" }],
            [
              { scale: 0, opacity: 0 },
              { duration: 0.6, ease: "circIn" },
            ],
          ]}
        >
          {PAGE_TRAIL_IMAGES[page].map((img, index) => (
            <div
              key={index}
              className="w-32 h-32 overflow-hidden shadow-lg"
              style={{
                border: "2px solid rgba(255, 255, 255, 0.3)",
                backgroundColor: "rgba(255, 255, 255, 0.1)",
              }}
            >
              <img
                src={img}
                alt={`Trail ${index}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </ImageTrail>

        <Navbar />

        <main className="w-full min-h-screen flex flex-col items-center justify-center pb-24">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{
                duration: TRANSITION_DURATION,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full flex flex-col items-center justify-center"
            >
              <CurrentPage />
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          current={page + 1}
          total={total}
          onPrev={goPrev}
          onNext={goNext}
          image={PAGE_IMAGES[page]}
        />
      </div>
      )}
    </>
  );
}
