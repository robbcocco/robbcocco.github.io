import { cn } from "@/lib/utils";
import React, { useRef, useState, useEffect } from "react";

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
  spawnOnClick?: boolean;
  className?: string;
  bubbleTextClassName?: string;
}

/**
 * Spawn near the mouse:
 * - Spawns ONCE on `mouseenter` per hover session (no respawn while staying over the same element).
 * - If you leave and re-enter, a new bubble spawns (previous ones can still fade).
 * - If `spawnOnClick` is true (default), clicking spawns an extra bubble right at the click position.
 *
 * Required global CSS once in your app:
 * @keyframes floatFade {
 *   0%   { opacity: 1; transform: translateX(-50%) translateY(0) scale(1) rotate(var(--rot, 0deg)); }
 *   100% { opacity: 0; transform: translateX(-50%) translateY(-18px) scale(0.6) rotate(var(--rot, 0deg)); }
 * }
 * .animate-floatFade { animation: floatFade 1200ms ease-out forwards; }
 */
export const PopItem = ({
  children,
  bubbleText,
  rotateMaxDeg = 45,
  spawnOnClick = true,
  className = "",
  bubbleTextClassName = ""
}: HoverPopItemProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const idRef = useRef(0);
  const hasSpawnedThisHover = useRef(false);

  // Detect if the device supports touch
  useEffect(() => {
    const checkTouchDevice = () => {
      return (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        // @ts-ignore - for older browsers
        navigator.msMaxTouchPoints > 0
      );
    };
    
    setIsTouchDevice(checkTouchDevice());
  }, []);

  const PADDING = 12; // inner safety margin
  const JITTER_X = 18; // random horizontal jitter radius (px)
  const JITTER_Y = 12; // random vertical jitter radius (px)
  const OFFSET_Y = -8; // spawn slightly above cursor

  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  const rand = (r: number) => (Math.random() * 2 - 1) * r;

  function spawnBubbleAt(e: React.MouseEvent<HTMLDivElement> | React.MouseEvent, text?: string) {
    const el = ref.current;
    if (!el) return;
    
    const rect = el.getBoundingClientRect();

    // Mouse coordinates relative to element
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Apply jitter and clamp within element bounds
    const left = clamp(x + rand(JITTER_X), PADDING, rect.width - PADDING);
    const top = -25 + clamp(y + OFFSET_Y + rand(JITTER_Y), PADDING, rect.height - PADDING);

    const maxDeg = clamp(rotateMaxDeg ?? 0, 0, 45);
    const rot = (Math.random() * 2 - 1) * maxDeg; // [-maxDeg, +maxDeg]

    const id = idRef.current++;
    const newBubble = { id, left, top, text: text ?? bubbleText, rot };
    
    setBubbles((prev) => [...prev, newBubble]);
  }

  function handleMouseEnter(e: React.MouseEvent<HTMLDivElement>) {
    if (!hasSpawnedThisHover.current) {
      spawnBubbleAt(e);
      hasSpawnedThisHover.current = true;
    }
  }

  function handleMouseLeave() {
    hasSpawnedThisHover.current = false; // allow spawn on next re-enter
  }

  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!spawnOnClick) return;
    // This will work for clicks anywhere within the div element
    spawnBubbleAt(e, 'CLICK'); // click always spawns, even within same hover session
  }

  return (
    <div
      ref={ref}
      className={cn("relative overflow-visible transition-colors", className)}
      onMouseEnter={isTouchDevice ? undefined : handleMouseEnter}
      onMouseLeave={isTouchDevice ? undefined : handleMouseLeave}
      onClickCapture={handleClick}
    >
      {children}

      {bubbles.map((b) => (
        <span
          key={b.id}
          className={cn("absolute z-100 pointer-events-none select-none text-sm font-semibold drop-shadow animate-float-fade", bubbleTextClassName)}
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
    </div>
  );
};
