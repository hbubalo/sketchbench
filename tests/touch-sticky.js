// Sticky-hover and tap check (mobile-native skill). Run with:
//   playwright-cli run-code --filename=tests/touch-sticky.js
// On a 390x844 touch phone, taps every visible pressable once and compares its look before and
// 600ms after the tap: whatever still differs is a hover state stuck on by the tap. Also reports
// tap highlight, touch-action and text-selection on controls.
async (page) => {
  const BASE = globalThis.LS_BASE || "http://127.0.0.1:3000/";
  const ctx = await page.context().browser().newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto(BASE, { waitUntil: "networkidle" });
  await p.waitForTimeout(2500);
  const PROPS = ["backgroundColor", "color", "borderTopColor", "boxShadow", "transform", "textDecorationColor", "opacity"];
  const targets = await p.evaluate(() => {
    const sel = "main a, main button, main summary, footer a, footer summary, nav.actionbar a";
    return [...document.querySelectorAll(sel)].map((el, i) => { el.dataset.qa = String(i); return i; });
  });
  const look = (i) => p.evaluate(({ i, PROPS }) => {
    const el = document.querySelector(`[data-qa="${i}"]`);
    if (!el) return null;
    const pick = (e, pseudo) => { const cs = getComputedStyle(e, pseudo); return PROPS.map((k) => cs[k]).join("|"); };
    const kids = [el, ...el.querySelectorAll("*")].slice(0, 12);
    return kids.map((k) => pick(k) + "||" + pick(k, "::after") + "||" + pick(k, "::before")).join("##");
  }, { i, PROPS });
  const stuck = [];
  for (const i of targets) {
    const loc = p.locator(`[data-qa="${i}"]`);
    if (!(await loc.isVisible())) continue;
    await loc.scrollIntoViewIfNeeded();
    // the details element toggles on tap: compare the closed look against a re-closed one
    const before = await look(i);
    const y = await p.evaluate(() => scrollY);
    await loc.tap({ noWaitAfter: true }).catch(() => {});
    await p.waitForTimeout(600);
    await p.evaluate((y) => { history.replaceState(null, "", location.pathname); window.scrollTo(0, y); document.querySelectorAll("details[open]").forEach((d) => d.removeAttribute("open")); }, y);
    await p.waitForTimeout(400);
    const after = await look(i);
    if (before !== after) {
      const info = await p.evaluate((i) => { const el = document.querySelector(`[data-qa="${i}"]`); return el.tagName.toLowerCase() + "." + [...el.classList].slice(0, 3).join(".") + " “" + el.textContent.trim().slice(0, 28) + "”"; }, i);
      const diff = [];
      const b = before.split("##"), a = after.split("##");
      b.forEach((x, k) => { if (x !== a[k]) { const bb = x.split(/\|\|?/), aa = a[k].split(/\|\|?/); bb.forEach((v, j) => { if (v !== aa[j]) diff.push(`node${k}.${["", "::after", "::before"][Math.floor(j / 8)] || ""}${PROPS[j % 8] || j}: ${v} -> ${aa[j]}`); }); } });
      stuck.push({ el: info, diff: diff.slice(0, 4) });
    }
  }
  const platform = await p.evaluate(() => {
    const ctl = [...document.querySelectorAll("a, button, summary")].filter((e) => e.offsetParent);
    const cs = (e) => getComputedStyle(e);
    return {
      hoverNone: matchMedia("(hover: none)").matches,
      tapHighlightOn: ctl.filter((e) => !/rgba\(0, 0, 0, 0\)|transparent/.test(cs(e).webkitTapHighlightColor)).length,
      noTouchAction: ctl.filter((e) => cs(e).touchAction !== "manipulation").length,
      selectableButtons: [...document.querySelectorAll("button, .btn, summary")].filter((e) => e.offsetParent && cs(e).userSelect !== "none").length,
      controls: ctl.length,
      viewportMeta: document.querySelector('meta[name=viewport]')?.content,
    };
  });
  await ctx.close();
  return JSON.stringify({ stuck, platform }, null, 1);
}
