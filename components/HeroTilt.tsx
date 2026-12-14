"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
  The board leans toward the pointer, a few degrees at most, as a product does on a turntable.
  Fine pointers only, never with reduced motion. The transform is written straight to the element
  (no React state, no inherited CSS variable), eased toward the target each frame, and the loop
  stops as soon as the board has settled, so an idle page runs no frames at all.
*/
const MAX_TILT = 7; // degrees
const MAX_SHIFT = 10; // px
const FOLLOW = 0.09; // share of the remaining distance covered per frame

export default function HeroTilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest<HTMLElement>(".hero");
    if (!el || !hero) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;

    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;

    const frame = () => {
      x += (tx - x) * FOLLOW;
      y += (ty - y) * FOLLOW;
      if (Math.abs(tx - x) < 0.001 && Math.abs(ty - y) < 0.001) {
        x = tx; y = ty; raf = 0;
      } else {
        raf = requestAnimationFrame(frame);
      }
      el.style.transform =
        `translate3d(${(x * MAX_SHIFT).toFixed(2)}px, ${(y * MAX_SHIFT).toFixed(2)}px, 0) ` +
        `rotateX(${(-y * MAX_TILT).toFixed(2)}deg) rotateY(${(x * MAX_TILT).toFixed(2)}deg)`;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick();
    };
    const leave = () => { tx = 0; ty = 0; kick(); };

    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="stage__tilt" ref={ref}>
      {children}
    </div>
  );
}
