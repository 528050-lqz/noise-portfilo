import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PASSWORD_HASH = "f19ccf1eb395a4d74606c59b491ecd0a37b5f26eae0ec55c33bbd2743c658b26";

async function sha256(value) {
  const data = new TextEncoder().encode(value.trim());
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function playUnlockSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.03);
    master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);
    master.connect(ctx.destination);

    const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.55, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      data[i] = (Math.random() * 2 - 1) * (1 - t) * (Math.sin(t * 210) > 0.48 ? 1 : 0.28);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1800, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(540, ctx.currentTime + 0.45);
    filter.Q.value = 5.5;
    noise.connect(filter);
    filter.connect(master);
    noise.start();

    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = "sine";
    chime.frequency.setValueAtTime(660, ctx.currentTime + 0.32);
    chime.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.6);
    chimeGain.gain.setValueAtTime(0.0001, ctx.currentTime + 0.32);
    chimeGain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.4);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
    chime.connect(chimeGain);
    chimeGain.connect(ctx.destination);
    chime.start(ctx.currentTime + 0.32);
    chime.stop(ctx.currentTime + 0.85);
    setTimeout(() => ctx.close(), 1100);
  } catch (e) {}
}

export default function Gate({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [showGate, setShowGate] = useState(true);

  useEffect(() => {
    if (localStorage.getItem("npUnlocked") === "true") {
      setShowGate(false);
      setTransitioning(false);
      onUnlock?.();
    }
  }, [onUnlock]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError(false);
    const hash = await sha256(password);
    if (hash === PASSWORD_HASH) {
      localStorage.setItem("npUnlocked", "true");
      playUnlockSound();
      setTransitioning(true);
      setTimeout(() => {
        setTransitioning(false);
        setShowGate(false);
        onUnlock?.();
      }, 1850);
    } else {
      setError(true);
    }
  }, [password, onUnlock]);

  if (!showGate && !transitioning) return null;

  return (
    <AnimatePresence>
      {(showGate || transitioning) && (
        <motion.div
          className="fixed inset-0 z-50 flex"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Left: portrait photo */}
          <div
            className="hidden md:block w-[42%] h-full"
            style={{
              background: "linear-gradient(180deg, rgba(40,32,27,0.05), rgba(40,32,27,0.18)), url(/gate-portrait.jpg) center / cover",
            }}
          />

          {/* Right: gate panel */}
          <div
            className="w-full md:w-[58%] h-full flex flex-col justify-center"
            style={{ background: "linear-gradient(135deg, #f7f2ea 0%, #eef3ed 100%)" }}
          >
          <div className="w-full max-w-md mx-auto px-6">
              <p className="text-[13px] text-stone-400 mb-3 tracking-wide">A quiet little place</p>
              <h1
                className="text-stone-800 leading-tight mb-5"
                style={{
                  fontFamily: '"Playfair Display", "Georgia", serif',
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  fontWeight: 500,
                }}
              >
                独属于你的相册
              </h1>
              <form onSubmit={handleSubmit} className="flex gap-3 max-w-sm">
                <input
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="YYYYMMDD"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(false); }}
                  className="w-full h-12 px-4 rounded-lg border border-stone-300 bg-white/70 text-stone-800 outline-none focus:border-rose-400 focus:shadow-[0_0_0_3px_rgba(194,154,139,0.18)] transition-shadow"
                />
                <button
                  type="submit"
                  className="w-24 h-12 rounded-lg bg-stone-800 text-stone-100 hover:bg-stone-700 transition-colors cursor-pointer flex-shrink-0"
                >
                  进入
                </button>
              </form>

              <p className="text-stone-400 text-[13px] mt-4 max-w-sm">
                密码是很重要的日子哦
              </p>

              {error && (
                <p className="mt-2 text-sm text-red-500">日期好像不对，再试一次。</p>
              )}

          </div>
          </div>

          {/* Unlock transition overlay */}
          {transitioning && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: "rgba(247,242,234,0.92)", backdropFilter: "blur(18px)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.85, times: [0, 0.22, 0.72, 1] }}
            >
              {/* Paw scratch */}
              <motion.div
                className="absolute w-[210px] h-[74px]"
                style={{ transform: "rotate(-12deg)" }}
                initial={{ opacity: 0, x: -76, y: 32, scaleX: 0.3 }}
                animate={{ opacity: [0, 0.88, 0], x: 92, y: -18, scaleX: 1 }}
                transition={{ duration: 1.25, delay: 0.2, ease: "easeOut", times: [0, 0.32, 1] }}
              >
                {[18, 36, 54].map((top, i) => (
                  <div
                    key={i}
                    className="absolute h-[2px] rounded-full"
                    style={{
                      width: "210px",
                      top: `${top}px`,
                      left: i === 1 ? "14px" : i === 2 ? "2px" : "0",
                      background: "linear-gradient(90deg, transparent, rgba(153,126,103,0.6), transparent)",
                    }}
                  />
                ))}
              </motion.div>
              <p
                className="text-stone-600 text-center px-4"
                style={{
                  fontFamily: '"Playfair Display", "Georgia", serif',
                  fontSize: "clamp(22px, 3.5vw, 40px)",
                  lineHeight: 1.2,
                }}
              >
                欢迎回来，今天也慢慢看。
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
