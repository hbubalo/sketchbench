// The site's base path: "" locally, "/sketchbench" on GitHub Pages (set by the deploy workflow).
// next.config.ts gives the same value to Next, which prefixes its own /_next files; every
// root-absolute path to a file in public/ goes through asset() so it gets the same prefix.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;
