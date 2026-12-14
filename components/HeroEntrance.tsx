"use client";

import { useEffect } from "react";

/*
  The hero's one entrance, once per visit (choreograph: marketing / first-run tier).

  Timeline (ms from start; start = hydration + fonts, capped at 200ms):
  | Element          | Role       | Starts | Duration | Motion                                  |
  | ARDUINO word     | Ground     | 0      | 1100     | fade + scale 1.06 -> 1, rises 4%        |
  | Board            | Hero       | 140    | 1300     | fade + rises 56px, scale .92, tilt -3deg|
  | H1, line 1       | Lead       | 380    | 720      | rises out of its word masks             |
  | H1, line 2       | Lead       | 470    | 720      | rises out of its word masks             |
  | Lead paragraph   | Support    | 600    | 560      | fade + 10px rise                        |
  | Primary button   | Support    | 690    | 520      | fade + 8px rise                         |
  | Secondary link   | Decoration | 740    | 420      | fade only                               |
  The stage lands first (word, then the board settling in front of it), then the words arrive.
  Everything is clickable the moment it is visible: opacity never blocks pointer events.

  Static: the nav (it is the page's frame, seen on every screen).

  Hold: the head script adds html.he-wait before first paint, so the words are hidden until this
  runs; a 1200ms safety mark (he-late) fades them in by CSS if this never runs. Reduced motion:
  everything appears together with a 200ms fade.
*/

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)"; // = --ease (app/layout.tsx tokens)

type Restore = () => void;

/** Wraps each word of the h1 in a mask, groups the words by the line the browser set them on. */
function maskLines(h1: HTMLElement): { lines: HTMLElement[][]; restore: Restore } {
  const original = Array.from(h1.childNodes);
  const label = h1.textContent?.replace(/\s+/g, " ").trim() ?? "";
  h1.setAttribute("aria-label", label);
  const words: HTMLElement[] = [];
  const frag = document.createDocumentFragment();
  label.split(" ").forEach((word, i) => {
    if (i) frag.append(" ");
    const mask = document.createElement("span");
    const inner = document.createElement("span");
    mask.className = "he-w";
    mask.setAttribute("aria-hidden", "true");
    inner.className = "he-w__in";
    inner.textContent = word;
    mask.append(inner);
    frag.append(mask);
    words.push(inner);
  });
  h1.replaceChildren(frag);

  const lines: HTMLElement[][] = [];
  let top: number | null = null;
  for (const w of words) {
    const t = w.getBoundingClientRect().top;
    if (top === null || Math.abs(t - top) > 3) {
      lines.push([]);
      top = t;
    }
    lines[lines.length - 1].push(w);
  }
  return {
    lines,
    restore: () => {
      h1.replaceChildren(...original);
      h1.removeAttribute("aria-label");
    },
  };
}

export default function HeroEntrance() {
  useEffect(() => {
    const html = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero[data-hero-enter]");
    if (!hero || html.classList.contains("he-run")) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const late = html.classList.contains("he-late");
    // already past the hero (a reload halfway down) or the CSS safety fade already ran: stand still
    if (late || hero.getBoundingClientRect().bottom < 0) {
      html.classList.add("he-run", "he-done");
      return;
    }

    const h1 = hero.querySelector<HTMLElement>("h1");
    const lead = hero.querySelector<HTMLElement>(".hero__lead");
    const [primary, secondary] = Array.from(hero.querySelectorAll<HTMLElement>(".btn-row > .btn"));
    const word = hero.querySelector<HTMLElement>(".stage__word");
    const board = hero.querySelector<HTMLElement>(".stage__board");
    const anims: Animation[] = [];
    let restore: Restore | null = null;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      anims.forEach((a) => a.cancel()); // fill: "backwards" leaves nothing behind, cancel is a no-op visually
      restore?.();
      html.classList.add("he-done");
    };

    const run = () => {
      if (finished) return;
      if (reduce) {
        // collapse the choreography: everything together, opacity only
        html.classList.add("he-run");
        [word, board, h1, lead, primary, secondary].forEach((el) =>
          el && anims.push(el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease", fill: "backwards" })),
        );
      } else {
        const masked = h1 ? maskLines(h1) : null;
        restore = masked?.restore ?? null;
        // he-run releases the CSS hold in the same frame the stage starts
        html.classList.add("he-run");
        if (word)
          anims.push(
            word.animate(
              [
                { opacity: 0, transform: "translateY(4%) scale(1.06)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: 1100, easing: EASE_OUT, fill: "backwards" },
            ),
          );
        if (board)
          anims.push(
            board.animate(
              [
                { opacity: 0, transform: "translateY(56px) scale(0.92) rotate(-3deg)" },
                { opacity: 1, offset: 0.45 },
                { opacity: 1, transform: "none" },
              ],
              { duration: 1300, delay: 140, easing: EASE_OUT, fill: "backwards" },
            ),
          );
        masked?.lines.forEach((line, k) =>
          line.forEach((w) =>
            anims.push(
              w.animate([{ transform: "translateY(110%)" }, { transform: "none" }], {
                duration: 720,
                delay: 380 + k * 90,
                easing: EASE_OUT,
                fill: "backwards",
              }),
            ),
          ),
        );
        const rise = (el: HTMLElement | undefined | null, delay: number, duration: number, y: number) =>
          el &&
          anims.push(
            el.animate(
              [
                { opacity: 0, transform: y ? `translateY(${y}px)` : "none" },
                { opacity: 1, transform: "none" },
              ],
              { duration, delay, easing: EASE_OUT, fill: "backwards" },
            ),
          );
        rise(lead, 600, 560, 10);
        rise(primary, 690, 520, 8);
        rise(secondary, 740, 420, 0);
      }
      Promise.all(anims.map((a) => a.finished)).then(finish, finish);
    };

    // the fonts first (a line set in the fallback face breaks elsewhere), 200ms at most
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 200))]).then(() => requestAnimationFrame(run));
    const guard = window.setTimeout(finish, 2600); // a hidden tab or a stall: the hero stands
    return () => window.clearTimeout(guard);
  }, []);

  return null;
}
