import { useState } from "react";

// Deterministic style per card — stable across renders, organic scatter
function cardStyle(index) {
  // Small card widths: like scattered polaroids on a table
  const widths = [136, 152, 128, 164, 144, 156, 172, 140, 160, 148, 132, 168];
  const w = widths[index % widths.length];

  // Aspect ratios: portrait-leaning with organic variety
  const ratios = [3 / 4, 4 / 5, 1 / 1, 2 / 3, 5 / 6, 5 / 7, 3 / 4, 4 / 5];
  const aspect = ratios[index % ratios.length];

  // Rotation: gentle scatter, -5deg to +5deg
  const rotations = [
    -3.2, 2.1, -4.5, 1.5, -2.8, 4.2, -1, 3.5, -5, 0.8, -2.2, 4.8, 1.2, -3.8, 2.5, -1.5,
  ];
  const rot = rotations[index % rotations.length];

  // Vary margin for organic placement — some cards have extra breathing room
  const margins = [
    { mt: "mt-3", mx: "mx-3" },
    { mt: "mt-1", mx: "mx-2" },
    { mt: "mt-5", mx: "mx-4" },
    { mt: "mt-0", mx: "mx-3" },
    { mt: "mt-2", mx: "mx-5" },
    { mt: "mt-4", mx: "mx-2" },
    { mt: "mt-1", mx: "mx-4" },
    { mt: "mt-3", mx: "mx-3" },
    { mt: "mt-6", mx: "mx-2" },
    { mt: "mt-0", mx: "mx-5" },
    { mt: "mt-2", mx: "mx-3" },
    { mt: "mt-4", mx: "mx-4" },
  ];
  const margin = margins[index % margins.length];

  return { w, aspect, rot, margin };
}

export default function DetailCard({ card, index, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  const { w, aspect, rot, margin } = cardStyle(index);

  // Polaroid border
  const pad = 7;

  return (
    <div
      className={`inline-flex flex-shrink-0 ${margin.mt} ${margin.mx} cursor-pointer group`}
      style={{
        width: `${w}px`,
        transform: `rotate(${rot}deg)`,
        marginBottom: "14px",
      }}
      onClick={() => onOpen?.(card.image)}
    >
      {/* Polaroid card: white border + photo */}
      <div
        className="relative w-full bg-white/90 shadow-md group-hover:shadow-2xl transition-shadow duration-300"
        style={{
          borderRadius: "5px",
          padding: `${pad}px`,
          paddingBottom: `${pad + 8}px`,
        }}
      >
        {/* Glow on hover */}
        <div
          className="absolute inset-0 rounded-[5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
          style={{
            boxShadow:
              "0 0 20px 3px rgba(255,255,240,0.55), 0 0 50px 6px rgba(255,220,180,0.22)",
          }}
        />

        {/* Photo area */}
        <div
          className="relative w-full overflow-hidden bg-stone-100"
          style={{ aspectRatio: aspect, borderRadius: "2px" }}
        >
          <img
            src={card.image}
            alt="Card"
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            style={{ objectPosition: "center 25%" }}
            onLoad={() => setLoaded(true)}
          />

          {/* Loading shimmer */}
          {!loaded && (
            <div className="absolute inset-0 bg-stone-200 animate-pulse" />
          )}

          {/* Hover brighten overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-white/6" />
        </div>
      </div>
    </div>
  );
}
