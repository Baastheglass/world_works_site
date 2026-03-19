"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

export function HeroBlob() {
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 });
  const target = useRef<Point>({ x: 0, y: 0 });
  const raf = useRef<number>();

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!raf.current) step();
    };

    const step = () => {
      const { x, y } = target.current;
      setPos((prev) => {
        const lerp = 0.12;
        const nx = prev.x + (x - prev.x) * lerp;
        const ny = prev.y + (y - prev.y) * lerp;
        return { x: nx, y: ny };
      });
      raf.current = requestAnimationFrame(step);
    };

    window.addEventListener("mousemove", handleMove);
    // Initialize to center
    target.current = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    step();

    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div
        className="absolute h-64 w-64 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(90,53,42,0.25),rgba(90,53,42,0.12),transparent_65%)] blur-3xl transition-opacity duration-500"
        style={{
          transform: `translate3d(${pos.x - 128}px, ${pos.y - 128}px, 0)`,
          opacity: 0.9,
        }}
      />
    </div>
  );
}
