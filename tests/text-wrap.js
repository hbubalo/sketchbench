// Text-wrapping stress (break-ui skill). Run with:
//   playwright-cli run-code --filename=tests/text-wrap.js
// For each width, and again with the text zoomed to 200% (root font-size), and again with
// worst-case strings swapped into the data-bearing nodes, it lists:
//   - overflow: an element whose content is wider than its box (text running out of it)
//   - offscreen: an element reaching past the viewport's right edge (sideways scroll)
//   - midword: a heading or label broken inside a word
//   - clipped: a line cut by overflow hidden/clip on a text box
async (page) => {
  const BASE = globalThis.LS_BASE || "http://127.0.0.1:3000/";
  const browser = page.context().browser();
  const widths = [320, 390, 768, 1024, 1440];
  // realistic worst cases for this page's data (board names, parts lists, facts, FAQ)
  const WORST = {
    ".tile__head h3": ["Arduino Nano ESP32 with headers", "Arduino Uno R4 WiFi (ABX00087)", "Mega 2560 Rev3 (SMD edition)"],
    ".tile__facts": [
      "ATmega328P, 14 digital pins, 6 analog inputs, USB-B, 5 V, 32 KB flash, barrel jack 7-12 V",
      "Renesas RA4M1, 12-bit DAC, CAN bus, op-amp, USB-C, 5 V logic, Qwiic connector, 12x8 LED matrix",
    ],
    ".spec-table tbody th": ["Arduino Nano ESP32 (u-blox NORA-W106)", "Uno R4 Minima"],
    ".spec-table tbody td": ["Renesas RA4M1 (Arm Cortex-M4F)", "ATmega4809-MFR", "240 MHz dual-core"],
    ".faq summary": ["Can I power an Arduino Uno R4 WiFi from a 9 V battery through the barrel jack while it is plugged into USB?"],
  };
  const results = [];
  for (const w of widths) {
    for (const mode of ["demo", "zoom200", "worst"]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 768, hasTouch: w < 768 });
      const p = await ctx.newPage();
      await p.goto(BASE, { waitUntil: "networkidle" });
      await p.waitForTimeout(1500);
      const found = await p.evaluate(({ mode, WORST }) => {
        if (mode === "zoom200") document.documentElement.style.fontSize = "200%";
        if (mode === "worst") {
          for (const [sel, vals] of Object.entries(WORST))
            document.querySelectorAll(sel).forEach((el, i) => { el.textContent = vals[i % vals.length]; });
        }
        const vw = document.documentElement.clientWidth;
        const name = (el) => el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (el.classList.length ? "." + [...el.classList].slice(0, 2).join(".") : "");
        const path = (el) => [el.parentElement?.parentElement, el.parentElement, el].filter(Boolean).map(name).join(">");
        const out = [];
        for (const el of document.querySelectorAll("body *")) {
          const cs = getComputedStyle(el);
          if (cs.display === "none" || cs.visibility === "hidden" || el.closest("[aria-hidden=true], .credits:not([open]) > :not(summary), details:not([open]) > :not(summary)")) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (hasText && el.scrollWidth > el.clientWidth + 1 && cs.overflowX !== "auto" && cs.overflowX !== "scroll" && cs.display !== "inline")
            out.push({ kind: "overflow", el: path(el), by: el.scrollWidth - el.clientWidth, text: el.textContent.trim().slice(0, 40) });
          if (r.right > vw + 1 && !el.closest(".hero__bg, .nav__links, [data-phone-fill]") && cs.position !== "fixed")
            out.push({ kind: "offscreen", el: path(el), right: Math.round(r.right), vw });
          if (hasText && /^(h1|h2|h3|summary|th|a|button)$/i.test(el.tagName)) {
            // a word broken across lines: a range over each word spans two line boxes
            const tn = [...el.childNodes].filter((n) => n.nodeType === 3);
            for (const n of tn) {
              const re = /\S+/g; let m;
              while ((m = re.exec(n.textContent))) {
                const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
                const rects = [...rg.getClientRects()].filter((x) => x.width > 0);
                if (rects.length > 1 && Math.abs(rects[0].top - rects[rects.length - 1].top) > 4) out.push({ kind: "midword", el: path(el), word: m[0] });
              }
            }
          }
          if (hasText && /hidden|clip/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2 && !el.matches(".he-w, .m-w"))
            out.push({ kind: "clipped", el: path(el), by: el.scrollHeight - el.clientHeight });
        }
        out.push({ kind: "page", sw: document.documentElement.scrollWidth, vw });
        return out;
      }, { mode, WORST });
      results.push({ w, mode, found });
      await ctx.close();
    }
  }
  return JSON.stringify(results);
}
