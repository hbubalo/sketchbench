"use client";

import { useEffect } from "react";
import { asset } from "@/lib/base";

// Loads the kit's ES modules after hydration: system.js (nav sheet, forms, guards), motion.js
// (hover, press, the hero's entrance), layout.js (hero sizing) and the diagram mount.
const MODULES = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
].map(asset);

export default function KitScripts() {
  useEffect(() => {
    for (const src of MODULES) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
