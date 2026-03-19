"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

export function HeroBlob() {
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 });
  const target = useRef<Point>({ x: 0, y: 0 });
  const raf = useRef<number | undefined>(undefined);

  useEffect(() => {
    const lerp = 0.12;
    const settleThreshold = 0.5;

    const animate = () => {
      setPos((prev) => {
        const dx = target.current.x - prev.x;
        const dy = target.current.y - prev.y;
        const nx = prev.x + dx * lerp;
        const ny = prev.y + dy * lerp;
        const isSettled =
          Math.abs(nx - target.current.x) < settleThreshold &&
          Math.abs(ny - target.current.y) < settleThreshold;

        if (isSettled) {
          raf.current = undefined;
          return { x: target.current.x, y: target.current.y };
        }

        raf.current = requestAnimationFrame(animate);
        return { x: nx, y: ny };
      });
    };

    const handleMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!raf.current) {
        raf.current = requestAnimationFrame(animate);
      }
    };

    const resetToCenter = () => {
      const center = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
      target.current = center;
      setPos(center);
    };

    // Initial position setup
    resetToCenter();

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("resize", resetToCenter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("resize", resetToCenter);
      if (raf.current) {
        cancelAnimationFrame(raf.current);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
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