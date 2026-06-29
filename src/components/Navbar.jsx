import { useState } from "react";
import { Link } from "react-router-dom";
import { LetterSwapPingPong } from "./LetterSwap.jsx";
import Lightbox from "./Lightbox.jsx";

export default function Navbar() {
  const [showAvatar, setShowAvatar] = useState(false);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 w-full flex justify-between items-start text-xs font-medium tracking-wider uppercase p-6 md:p-12 md:py-7 pointer-events-auto z-40">
        <div className="flex items-center space-x-6">
          <Link to="/" className="hidden sm:block text-stone-500 text-xs tracking-widest hover:text-stone-800 transition-colors">
            <LetterSwapPingPong
              label="Xi Chen"
              className="text-xs font-medium tracking-widest uppercase"
            />
          </Link>
          <button
            onClick={() => { localStorage.removeItem("npUnlocked"); window.location.href = "/?reset"; }}
            className="text-stone-400 hover:text-stone-700 hover:scale-125 active:scale-90 transition-all duration-200 text-base cursor-pointer"
            title="Lock screen"
          >
            🔒
          </button>
        </div>
        <div className="flex items-center space-x-8">
          <nav className="space-x-4">
            <Link to="/berlin" className="hover:underline cursor-pointer">
              <LetterSwapPingPong
                label="FREEDOM"
                className="text-xs font-medium tracking-wider uppercase"
              />
            </Link>
          </nav>
          <button
            onClick={() => setShowAvatar(true)}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-stone-300/80 shadow-md hover:shadow-lg hover:scale-110 transition-all duration-200 cursor-pointer flex-shrink-0"
          >
            <img src="/avatar.jpg" alt="Profile" className="w-full h-full object-cover" style={{ imageRendering: "auto" }} />
          </button>
        </div>
      </header>

      <Lightbox src={showAvatar ? "/avatar-full.jpg" : null} alt="Profile" onClose={() => setShowAvatar(false)} />
    </>
  );
}
