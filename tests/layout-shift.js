// Layout-shift harness (fix-layout-shift skill). Run with:
//   playwright-cli run-code --filename=tests/layout-shift.js
// Loads the page cold on throttled Slow 4G at 390 (touch, 4x CPU) and 1440, waits for load,
// network idle and 3 s more, then returns every layout-shift entry with what moved.
async (page) => {
  const BASE = globalThis.LS_BASE || "http://127.0.0.1:3000/";
  const browser = page.context().browser();
  const widths = [
    { label: "mobile", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, cpu: 4 },
    { label: "desktop", viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false, cpu: 1 },
  ];
  const observer = () => {
    const sel = (n) => {
      const parts = [];
      for (let el = n?.nodeType === 1 ? n : n?.parentElement, i = 0; el && i < 3; el = el.parentElement, i++) {
        let s = el.tagName.toLowerCase();
        if (el.id) s += "#" + el.id;
        const c = [...el.classList].slice(0, 3);
        if (c.length) s += "." + c.join(".");
        parts.unshift(s);
      }
      return parts.join(" > ");
    };
    window.__shifts = [];
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        window.__shifts.push({
          t: Math.round(e.startTime),
          value: +e.value.toFixed(4),
          afterInput: e.hadRecentInput,
          sources: e.sources.map((s) => ({
            node: sel(s.node),
            from: [s.previousRect.x, s.previousRect.y, s.previousRect.width, s.previousRect.height].map(Math.round),
            to: [s.currentRect.x, s.currentRect.y, s.currentRect.width, s.currentRect.height].map(Math.round),
          })),
        });
      }
    }).observe({ type: "layout-shift", buffered: true });
  };
  const cls = (shifts) => {
    let best = 0, cur = 0, start = 0, last = -1e9;
    for (const s of shifts.filter((x) => !x.afterInput)) {
      if (s.t - last > 1000 || s.t - start > 5000) { cur = 0; start = s.t; }
      cur += s.value; last = s.t; best = Math.max(best, cur);
    }
    return +best.toFixed(4);
  };
  const out = {};
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: w.viewport, isMobile: w.isMobile, hasTouch: w.hasTouch });
    const p = await ctx.newPage();
    await p.addInitScript(observer);
    const cdp = await ctx.newCDPSession(p);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false, latency: 562.5,
      downloadThroughput: (1.6 * 1024 * 1024 / 8) * 0.9, uploadThroughput: (750 * 1024 / 8) * 0.9,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: w.cpu });
    await p.goto(BASE, { waitUntil: "load", timeout: 120000 });
    await p.waitForLoadState("networkidle", { timeout: 120000 }).catch(() => {});
    await p.waitForTimeout(3000);
    const shifts = await p.evaluate(() => window.__shifts);
    out[w.label] = { cls: cls(shifts), count: shifts.length, shifts };
    await ctx.close();
  }
  return JSON.stringify(out, null, 1);
}
