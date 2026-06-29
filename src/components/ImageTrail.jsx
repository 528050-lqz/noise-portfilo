import { Children, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimate, useAnimationFrame } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import { useMouseVector } from "../hooks/useMouseVector";

const ImageTrail = ({
  children,
  newOnTop = true,
  rotationRange = 15,
  containerRef,
  animationSequence = [
    [{ scale: 1.2 }, { duration: 0.1, ease: "circOut" }],
    [{ scale: 0 }, { duration: 0.5, ease: "circIn" }],
  ],
  interval = 100,
}) => {
  const [trailItems, setTrailItems] = useState([]);
  const lastAddedTimeRef = useRef(0);
  const { position: mousePosition } = useMouseVector(containerRef);
  const lastMousePosRef = useRef(mousePosition.current);
  const currentIndexRef = useRef(0);

  const childrenArray = useMemo(() => Children.toArray(children), [children]);

  const removeFromTrail = useCallback((itemId) => {
    setTrailItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  useAnimationFrame((time) => {
    const pos = mousePosition.current;

    // Skip if mouse hasn't moved
    if (
      lastMousePosRef.current.x === pos.x &&
      lastMousePosRef.current.y === pos.y
    ) {
      return;
    }
    lastMousePosRef.current = pos;

    if (time - lastAddedTimeRef.current < interval) {
      return;
    }
    lastAddedTimeRef.current = time;

    const newItem = {
      id: uuidv4(),
      x: pos.x,
      y: pos.y,
      rotation: (Math.random() - 0.5) * rotationRange * 2,
      animationSequence,
      child: childrenArray[currentIndexRef.current],
    };

    currentIndexRef.current =
      (currentIndexRef.current + 1) % childrenArray.length;

    setTrailItems((prev) => {
      // Cap trail length to prevent memory leak
      const next = newOnTop ? [...prev, newItem] : [newItem, ...prev];
      return next.length > 24 ? next.slice(-24) : next;
    });
  });

  return (
    <div className="relative w-full h-full pointer-events-none">
      {trailItems.map((item) => (
        <TrailItem key={item.id} item={item} onComplete={removeFromTrail} />
      ))}
    </div>
  );
};

const TrailItem = ({ item, onComplete }) => {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    const sequence = item.animationSequence.map((segment) => [
      scope.current,
      ...segment,
    ]);

    animate(sequence).then(() => {
      onComplete(item.id);
    });
  }, []);

  return (
    <motion.div
      ref={scope}
      className="absolute"
      style={{
        left: item.x,
        top: item.y,
        rotate: item.rotation,
      }}
    >
      {item.child}
    </motion.div>
  );
};

export { ImageTrail };
