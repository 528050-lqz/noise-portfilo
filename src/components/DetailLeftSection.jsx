import { LetterSwapPingPong } from "./LetterSwap.jsx";

export default function DetailLeftSection({
  title,
  description,
  scrollPercentage,
  pageIndex,
  onBack,
}) {
  return (
    <div className="w-full md:w-[16%] flex flex-col justify-between py-4 z-20">
      <div className="mt-4">
        <h1
          className="text-4xl md:text-5xl font-medium leading-[0.9] tracking-tighter italic"
          style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
        >
          {title[0]}
        </h1>
        <h1
          className="text-4xl md:text-5xl font-medium leading-[0.9] tracking-tighter italic mt-1"
          style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
        >
          {title[1]}
        </h1>
        <p className="text-[12px] text-stone-600 max-w-[200px] leading-relaxed mt-8 font-normal">
          {description}
        </p>
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-6 border border-stone-900 rounded-full px-4 py-1.5 text-[11px] uppercase font-medium tracking-wider mt-6 hover:bg-stone-900 hover:text-white transition-colors cursor-pointer"
        >
          <LetterSwapPingPong
            label="BACK ←"
            className="text-[11px] uppercase font-medium tracking-wider"
          />
        </button>
      </div>

      <div className="relative w-36 h-36 border border-stone-300 rounded-full flex items-center justify-center mt-8 md:mt-0">
        <span className="text-4xl font-light tracking-tighter">
          {scrollPercentage}%
        </span>
      </div>
    </div>
  );
}
