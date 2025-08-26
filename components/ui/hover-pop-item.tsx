import { cn } from "@/lib/utils";
import React, { useRef, useState } from "react";

export type Bubble = {
  id: number;
  left: number;
  top: number;
  text: string;
  rot: number;
};

export type CSSVars = React.CSSProperties & { ["--rot"]?: string };

export interface HoverPopItemProps {
  children: React.ReactNode;
  bubbleText: string;
  rotateMaxDeg?: number;
  className?: string;
  bubbleTextClassName?: string;
}

export const HoverPopItem = ({
  children,
  bubbleText,
  rotateMaxDeg = 45,
  className = "",
  bubbleTextClassName = ""
}: HoverPopItemProps) => {
  const ref = useRef<HTMLLIElement>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const idRef = useRef(0);
  const hasSpawnedThisHover = useRef(false);

  const PADDING = 12;
  const JITTER_X = 18;
  const JITTER_Y = 12;
  const OFFSET_Y = -8;

  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  const rand = (r: number) => (Math.random() * 2 - 1) * r;

  function spawnBubbleAt(e: React.MouseEvent<HTMLLIElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const left = clamp(x + rand(JITTER_X), PADDING, rect.width - PADDING);
    const top = -25 + clamp(y + OFFSET_Y + rand(JITTER_Y), PADDING, rect.height - PADDING);

    const maxDeg = clamp(rotateMaxDeg ?? 0, 0, 45);
    const rot = (Math.random() * 2 - 1) * maxDeg;

    const id = idRef.current++;
    setBubbles((prev) => [...prev, { id, left, top, text: bubbleText, rot }]);
  }

  function handleMouseEnter(e: React.MouseEvent<HTMLLIElement>) {
    if (!hasSpawnedThisHover.current) {
      spawnBubbleAt(e);
      hasSpawnedThisHover.current = true;
    }
  }

  function handleMouseLeave() {
    hasSpawnedThisHover.current = false;
  }

  return (
    <li
      ref={ref}
      className={cn("relative overflow-visible transition-colors", className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      {bubbles.map((b) => (
        <span
          key={b.id}
          className={cn("absolute z-20 pointer-events-none select-none text-sm font-semibold drop-shadow animate-floatFade", bubbleTextClassName)}
          style={{
            left: `${b.left}px`,
            top: `${b.top}px`,
            "--rot": `${b.rot}deg`,
          } as CSSVars}
          onAnimationEnd={() => setBubbles((arr) => arr.filter((x) => x.id !== b.id))}
        >
          {b.text}
        </span>
      ))}
    </li>
  );
};
