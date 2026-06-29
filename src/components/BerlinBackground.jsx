import { useEffect, useRef, useState } from "react";

const BerlinBackground = () => {
  const containerRef = useRef(null);
  const globalVelocityRef = useRef(0);
  const touchStartRef = useRef(0);
  const timeRef = useRef(0);
  const [positions, setPositions] = useState({
    left: [0, 1, 2, 3],
    right: [0.5, 1.5, 2.5, 3.5],
  });

  const TEXT_DATA = [
    { title: "To Be\nMindful", no: "No. 01", year: "走心" },
    { title: "Follow\nYour Heart", no: "No. 02", year: "随心" },
    { title: "Fall\nFor", no: "No. 03", year: "倾心" },
    { title: "Adorable\nMe", no: "No. 04", year: "合集" },
  ];

  const IMG_URLS = [
    "/portfolio/01.jpg",
    "/illustration/01.jpg",
    "/photograph/01.jpg",
    "/portfolio/07.jpg",
    "/illustration/12.jpg",
    "/photograph/08.jpg",
    "/portfolio/19.jpg",
    "/photograph/16.jpg",
  ];

  const CONFIG = {
    size: 200,
    gap: 40,
    trackOffset: 150,
    friction: 0.6,
    bounce: 0.3,
    settleThreshold: 0.05,
    autoSpeed: 0.15,
  };

  const totalHeight = 4 * CONFIG.size + 4 * CONFIG.gap;

  const mod = (n, m) => ((n % m) + m) % m;

  useEffect(() => {
    const handleWheel = (e) => {
      globalVelocityRef.current += e.deltaY * 0.5;
    };
    const handleTouchStart = (e) => {
      touchStartRef.current = e.touches[0].clientY;
    };
    const handleTouchMove = (e) => {
      const delta = touchStartRef.current - e.touches[0].clientY;
      touchStartRef.current = e.touches[0].clientY;
      globalVelocityRef.current += delta * 1;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    const animate = (timestamp) => {
      // Auto-scroll: gentle sinusoidal drift
      timeRef.current = timestamp;
      const autoVel = Math.sin(timestamp * 0.0004) * CONFIG.autoSpeed;
      globalVelocityRef.current += autoVel;

      globalVelocityRef.current *= CONFIG.friction;
      if (Math.abs(globalVelocityRef.current) < 2 && Math.abs(globalVelocityRef.current) > CONFIG.settleThreshold) {
        globalVelocityRef.current *= 1 - CONFIG.bounce * 0.1;
      }
      if (Math.abs(globalVelocityRef.current) < CONFIG.settleThreshold && Math.abs(autoVel) < 0.01) {
        globalVelocityRef.current = 0;
      }

      setPositions((prev) => {
        const delta = globalVelocityRef.current / (CONFIG.size + CONFIG.gap);
        return {
          left: prev.left.map((pos) => mod(pos + delta + 4, 4)),
          right: prev.right.map((pos) => mod(pos - delta + 4, 4)),
        };
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  const renderCircle = (index, isText, track, position) => {
    const baseY = position * (CONFIG.size + CONFIG.gap);
    const x = track === "left" ? -CONFIG.trackOffset : CONFIG.trackOffset;
    const y = baseY - totalHeight / 2;

    const style = {
      position: "absolute",
      width: CONFIG.size,
      height: CONFIG.size,
      borderRadius: "50%",
      left: `calc(50% + ${x}px - ${CONFIG.size / 2}px)`,
      top: `calc(50% + ${y}px - ${CONFIG.size / 2}px)`,
      transform: `translateY(${globalVelocityRef.current * 0.15}px) scale(${1 + Math.abs(globalVelocityRef.current) * 0.001})`,
      transition: "transform 0.05s ease-out",
      willChange: "transform",
    };

    if (isText) {
      const textItem = TEXT_DATA[index % TEXT_DATA.length];
      const lines = textItem.title.split("\n");

      return (
        <div
          key={`${track}-${index}`}
          style={{
            ...style,
            backgroundColor: "rgba(200,220,240,0.4)",
            border: "1px solid rgba(100,140,180,0.25)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: '"Playfair Display", "Georgia", serif',
          }}
        >
          <div style={{ fontSize: "11px", color: "rgba(40,60,80,0.5)", marginBottom: "18px", letterSpacing: "0.05em" }}>
            {textItem.no}
          </div>
          <div style={{ fontSize: "22px", fontWeight: "600", fontStyle: "italic", color: "#1a2a3a", lineHeight: "1.25" }}>
            {lines.map((line, i) => <div key={i}>{line}</div>)}
          </div>
          <div style={{ fontSize: "12px", color: "#c8a040", marginTop: "18px", fontWeight: 500 }}>
            {textItem.year}
          </div>
        </div>
      );
    }

    const imgUrl = IMG_URLS[index % IMG_URLS.length];
    return (
      <div key={`${track}-${index}`} style={{ ...style, overflow: "hidden" }}>
        <img src={imgUrl} alt={`Image ${index}`} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
      </div>
    );
  };

  return (
    <div ref={containerRef} style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1, overflow: "hidden" }}>
      {positions.left.map((pos, i) => renderCircle(i, i % 2 === 0, "left", pos))}
      {positions.right.map((pos, i) => renderCircle(i, i % 2 !== 0, "right", pos))}
    </div>
  );
};

export default BerlinBackground;
