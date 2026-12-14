// Interrupt check (interrupt-ui skill). Run with:
//   playwright-cli run-code --filename=tests/interrupt.js
// Interrupts every animation on the page halfway and samples the moving element's opacity and
// transform on every frame. A "jump" is a frame-to-frame change far larger than its neighbours.
async (page) => {
  const BASE = globalThis.LS_BASE || "http://127.0.0.1:3000/";
  const browser = page.context().browser();
  const report = [];
  // frame sampler installed in the page: records [t, opacity, translateY, scale] for one selector
  const sampler = () => {
    window.__sample = (sel, ms) => new Promise((res) => {
      const out = []; const t0 = performance.now();
      const tick = () => {
        const el = document.querySelector(sel);
        if (el) {
          const cs = getComputedStyle(el); const m = new DOMMatrixReadOnly(cs.transform === "none" ? undefined : cs.transform);
          out.push([Math.round(performance.now() - t0), +(+cs.opacity).toFixed(3), +m.m42.toFixed(2), +m.m11.toFixed(4), cs.visibility]);
        }
        if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(out);
      };
      requestAnimationFrame(tick);
    });
  };
  const jumps = (frames, idx, limit) => {
    const out = [];
    for (let i = 1; i < frames.length; i++) {
      const d = Math.abs(frames[i][idx] - frames[i - 1][idx]);
      if (d > limit) out.push({ t: frames[i][0], from: frames[i - 1][idx], to: frames[i][idx] });
    }
    return out;
  };

  // ---------------------------------------------------------------- phone: the menu sheet
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); await p.addInitScript(sampler);
    await p.goto(BASE, { waitUntil: "networkidle" }); await p.waitForTimeout(2200);
    const t = p.locator(".nav__toggle");
    // close while opening (at ~30% of the 200ms open)
    const s1 = p.evaluate(() => window.__sample(".nav__links", 600));
    await t.tap(); await p.waitForTimeout(60); await t.tap();
    const f1 = await s1;
    report.push({ case: "phone sheet: close at 30% of opening", end: await p.evaluate(() => ({ open: document.querySelector(".nav").classList.contains("is-open"), expanded: document.querySelector(".nav__toggle").getAttribute("aria-expanded") })), opacityJumps: jumps(f1, 1, 0.35), frames: f1.filter((_, i) => i % 3 === 0).slice(0, 14) });
    // five taps in a second: ends open (odd count)
    for (let i = 0; i < 5; i++) { await t.tap(); await p.waitForTimeout(150); }
    await p.waitForTimeout(400);
    report.push({ case: "phone sheet: 5 taps in 750ms", end: await p.evaluate(() => ({ open: document.querySelector(".nav").classList.contains("is-open"), expanded: document.querySelector(".nav__toggle").getAttribute("aria-expanded"), linksOpacity: getComputedStyle(document.querySelector(".nav__links")).opacity })) });
    // Escape halfway through a fresh open
    await t.tap(); await p.waitForTimeout(400); // close it (it was open)
    await t.tap(); await p.waitForTimeout(80); await p.keyboard.press("Escape"); await p.waitForTimeout(300);
    report.push({ case: "phone sheet: Escape at 40% of opening", end: await p.evaluate(() => ({ open: document.querySelector(".nav").classList.contains("is-open"), focus: document.activeElement?.className })) });
    // the action bar: scroll down past the hero and straight back up mid-slide
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(400);
    const s2 = p.evaluate(() => window.__sample("nav.actionbar", 900));
    await p.evaluate(() => window.scrollTo(0, 1400)); await p.waitForTimeout(90);
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(90);
    await p.evaluate(() => window.scrollTo(0, 1400));
    const f2 = await s2;
    report.push({ case: "phone action bar: shown, hidden, shown within 180ms", end: await p.evaluate(() => document.querySelector("nav.actionbar").dataset.bar), yJumps: jumps(f2, 2, 30), frames: f2.filter((_, i) => i % 4 === 0).slice(0, 14) });
    // a tap on the hero's button while the entrance is still running
    await p.goto(BASE + "?r=" + Date.now(), { waitUntil: "domcontentloaded" });
    await p.waitForSelector("html.he-run", { timeout: 5000 }).catch(() => {});
    await p.waitForTimeout(150);
    const op = await p.evaluate(() => getComputedStyle(document.querySelector(".hero .btn--primary")).opacity);
    await p.locator(".hero .btn--primary").tap({ force: true });
    await p.waitForTimeout(700);
    report.push({ case: "hero: tap the main button mid-entrance", buttonOpacityAtTap: op, hashAfter: await p.evaluate(() => location.hash), scrolled: await p.evaluate(() => scrollY > 200) });
    await ctx.close();
  }

  // ---------------------------------------------------------------- desktop: the mega menu
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage(); await p.addInitScript(sampler);
    await p.goto(BASE, { waitUntil: "networkidle" }); await p.waitForTimeout(2200);
    const word = p.locator(".nav__item").first();
    const box = await word.boundingBox();
    // leave while it is opening (150ms intent + ~70ms into the 200ms fade)
    const s1 = p.evaluate(() => window.__sample(".nav__item .nav__menu", 800));
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await p.waitForTimeout(220);
    await p.mouse.move(box.x + box.width / 2, 600);
    await p.waitForTimeout(120);
    // and come back while it is closing
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    const f1 = await s1;
    report.push({ case: "desktop menu: leave at 35% open, return mid-close", opacityJumps: jumps(f1, 1, 0.35), yJumps: jumps(f1, 2, 3), frames: f1.filter((_, i) => i % 3 === 0).slice(0, 18) });
    // the page behind takes a click while the panel closes
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.waitForTimeout(600);
    await p.mouse.move(720, 760); await p.waitForTimeout(30);
    const under = await p.evaluate(() => { const el = document.elementFromPoint(720, 400); return el?.closest(".nav__menu") ? "menu (still catching clicks)" : el?.tagName; });
    report.push({ case: "desktop menu: what is under the pointer 30ms into closing", under });
    // a button pressed and released fast five times: ends at rest
    const btn = p.locator(".hero .btn--primary");
    const b = await btn.boundingBox();
    await p.mouse.move(b.x + 20, b.y + 10);
    for (let i = 0; i < 5; i++) { await p.mouse.down(); await p.waitForTimeout(40); await p.mouse.up(); await p.waitForTimeout(40); }
    await p.waitForTimeout(400);
    report.push({ case: "desktop button: 5 presses in 400ms", restTransform: await p.evaluate(() => getComputedStyle(document.querySelector(".hero .btn--primary")).transform) });
    await ctx.close();
  }
  return JSON.stringify(report, null, 1);
}
