"use client";

import { useEffect, useState } from "react";

const phrases = [
  "Pishy ko kehtein hain moot",
  "You are so cute!",
  "Mein maarun ga.",
];

type TitleRotatorProps = {
  className?: string;
};

export function TitleRotator({ className }: TitleRotatorProps) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index];
    const typingSpeed = isDeleting ? 40 : 60;
    const holdDelay = 1200;

    if (!isDeleting && display === current) {
      const hold = setTimeout(() => setIsDeleting(true), holdDelay);
      return () => clearTimeout(hold);
    }

    if (isDeleting && display === "") {
      const next = setTimeout(() => {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % phrases.length);
      }, typingSpeed);
      return () => clearTimeout(next);
    }

    const timeout = setTimeout(() => {
      const nextLength = display.length + (isDeleting ? -1 : 1);
      setDisplay(current.slice(0, nextLength));
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [display, isDeleting, index]);

  const baseClasses = "block min-h-[5.8rem] md:min-h-[7.6rem]";

  return (
    <span className={className ? `${baseClasses} ${className}` : baseClasses}>
      {display}
      <span className="inline-block w-[6px] animate-pulse">|</span>
    </span>
  );
}
