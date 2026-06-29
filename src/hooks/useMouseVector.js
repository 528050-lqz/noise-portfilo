import { useEffect, useRef } from "react";

export const useMouseVector = (containerRef) => {
  const positionRef = useRef({ x: 0, y: 0 });
  const vectorRef = useRef({ dx: 0, dy: 0 });
  const lastPositionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (x, y) => {
      let newX, newY;

      if (containerRef && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        newX = x - rect.left;
        newY = y - rect.top;
      } else {
        newX = x;
        newY = y;
      }

      const dx = newX - lastPositionRef.current.x;
      const dy = newY - lastPositionRef.current.y;

      // Mutate refs — no React re-render
      positionRef.current = { x: newX, y: newY };
      vectorRef.current = { dx, dy };
      lastPositionRef.current = { x: newX, y: newY };
    };

    const handleMouseMove = (ev) => {
      updatePosition(ev.clientX, ev.clientY);
    };

    const handleTouchMove = (ev) => {
      const touch = ev.touches[0];
      updatePosition(touch.clientX, touch.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [containerRef]);

  return { position: positionRef, vector: vectorRef };
};
