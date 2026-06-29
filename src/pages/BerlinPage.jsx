import { Link } from "react-router-dom";
import BerlinBackground from "../components/BerlinBackground";
import Navbar from "../components/Navbar";

export default function BerlinPage() {
  return (
    <>
      <div className="relative z-10 w-full h-screen overflow-hidden" style={{ background: "linear-gradient(180deg, #e8f2fa 0%, #dce8f4 30%, #e0ecf6 60%, #ecf4fc 100%)" }}>
        {/* Subtle cloud pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(ellipse at 20% 30%, rgba(255,255,255,0.8) 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, rgba(255,255,255,0.6) 0%, transparent 40%), radial-gradient(ellipse at 40% 80%, rgba(255,255,255,0.7) 0%, transparent 45%)",
          }}
        />

        <Navbar />

        {/* Left decoration */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 z-20 hidden md:block">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 border border-blue-300/60 rounded-full px-4 py-1.5 text-[12px] uppercase font-medium tracking-wider mt-8 hover:bg-white/60 hover:border-blue-400 transition-colors text-blue-600"
          >
            <span>BACK</span>
            <span>←</span>
          </Link>
        </div>

        {/* Right decoration */}
        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 hidden md:block">
          <div className="text-right">
            <div className="text-[10px] tracking-widest uppercase text-blue-400/70 font-medium leading-relaxed mb-8">
              <p className="mt-2">Scroll</p>
            </div>
          </div>
        </div>

        {/* Mobile BACK button */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 md:hidden">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 border border-blue-300 rounded-full px-4 py-1.5 text-[11px] uppercase font-medium tracking-wider hover:bg-white/80 transition-colors bg-white/60 backdrop-blur-sm text-blue-600"
          >
            <span>BACK</span>
            <span>←</span>
          </Link>
        </div>

        <BerlinBackground />
      </div>
    </>
  );
}
