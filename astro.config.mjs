import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import AutoImport from "astro-auto-import";
import { defineConfig, fontProviders } from "astro/config";
import remarkCollapse from "remark-collapse";
import remarkToc from "remark-toc";
import sharp from "sharp";
import config from "./src/config/config.json";
import theme from "./src/config/theme.json";

// Helper to parse font string format: "FontName:wght@400;500;600;700"
function parseFontString(fontStr) {
  const [name, weightPart] = fontStr.split(":");
  let weights = [400];

  if (weightPart) {
    const weightMatch = weightPart.match(/wght@?([\d;]+)/);
    if (weightMatch) {
      weights = weightMatch[1].split(";").map((w) => parseInt(w, 10));
    }
  }

  const cleanName = name.replace(/\+/g, " ");
  return { name: cleanName, weights };
}

// Build fonts configuration from theme.json
const fontsConfig = Object.entries(theme.fonts.font_family)
  .filter(([key]) => !key.includes("_type"))
  .map(([key, fontStr]) => {
    const { name, weights } = parseFontString(fontStr);
    const typeKey = `${key}_type`;
    const fallback = theme.fonts.font_family[typeKey] || "sans-serif";

    return {
      name,
      cssVariable: `--font-${key}`,
      provider: fontProviders.google(),
      weights,
      display: "swap",
      fallbacks: [fallback],
    };
  });


// Temporary maintenance mode: set to false to restore all original pages.
const maintenanceMode = true;
const maintenancePage = "<!doctype html><html lang=\"de-CH\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Codepixel | Work in Progress</title><link rel=\"icon\" href=\"/images/codepixel-favicon.svg\"><style>*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 0%,#241707,#050608 65%);color:#f8f6f1;font:16px/1.6 system-ui,sans-serif;text-align:center}main{width:min(760px,100%);padding:48px 24px}img{width:min(210px,75%);height:auto;margin-bottom:56px}.status{color:#ff9800;letter-spacing:.24em;font-size:12px;text-transform:uppercase}.dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#ff9800;margin-right:10px;animation:pulse 1.8s infinite}h1{font-size:clamp(42px,9vw,88px);line-height:1.05;letter-spacing:-.055em;margin:22px 0}h1 span{color:#ff9800}p{color:#a6a6aa;max-width:480px;margin:20px auto}.track{height:3px;width:180px;margin:32px auto;background:#3a2a12;overflow:hidden;border-radius:4px}.track:after{content:\"\";display:block;width:45%;height:100%;background:linear-gradient(90deg,#ff9800,#ffd000);animation:move 2s ease-in-out infinite}a{color:#ffd000;text-underline-offset:5px}footer{margin-top:60px;font-size:12px;color:#a6a6aa}@keyframes move{from{transform:translateX(-100%)}to{transform:translateX(320%)}}@keyframes pulse{50%{opacity:.35}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style></head><body><main><img src=\"/images/codepixel-logo.svg\" alt=\"Codepixel\"><div class=\"status\"><span class=\"dot\"></span>Website in Bearbeitung</div><h1>Work in <span>Progress.</span></h1><div class=\"track\" aria-hidden=\"true\"></div><p>Wir arbeiten gerade an unserer Website. Schon bald sind wir wieder für Sie da. In der Zwischenzeit erreichen Sie uns wie gewohnt per E-Mail oder Telefon.</p><p><a href=\"mailto:Jasmina@codepixel.ch\">Jasmina@codepixel.ch</a><br><a href=\"tel:+41799566661\">+41 79 956 66 61</a></p><footer>© Codepixel · Switzerland</footer></main></body></html>";
const maintenanceIntegration = {
  name: "codepixel-maintenance",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      if (!maintenanceMode) return;
      const { readdir, writeFile } = await import("node:fs/promises");
      const { fileURLToPath } = await import("node:url");
      const { join } = await import("node:path");
      const root = fileURLToPath(dir);
      async function replacePages(folder) {
        for (const entry of await readdir(folder, { withFileTypes: true })) {
          const path = join(folder, entry.name);
          if (entry.isDirectory()) await replacePages(path);
          else if (entry.name.endsWith(".html")) await writeFile(path, maintenancePage);
        }
      }
      await replacePages(root);
      await writeFile(join(root, "404.html"), maintenancePage);
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: config.site.base_url ? config.site.base_url : "http://examplesite.com",
  base: config.site.base_path ? config.site.base_path : "/",
  trailingSlash: config.site.trailing_slash ? "always" : "never",
  image: { service: sharp() },
  // Alte Adressen leiten automatisch auf die neuen deutschen Adressen um
  redirects: {
    "/pricing": "/preise",
    "/features": "/leistungen",
    "/contact": "/kontakt",
    "/case-studies": "/projekte",
    "/case-studies/case-study-1": "/projekte/case-study-1",
    "/case-studies/case-study-2": "/projekte/case-study-2",
    "/case-studies/case-study-3": "/projekte/case-study-3",
    "/case-studies/case-study-4": "/projekte/case-study-4",
    "/case-studies/case-study-5": "/projekte/case-study-5",
    "/leistungen/prozesse": "/leistungen/prozesscoaching",
    "/leistungen/coaching": "/leistungen/prozesscoaching",
  },
  vite: {
    plugins: [tailwindcss()],
    server: { watch: { ignored: ["**/.claude/**"] } },
  },
  fonts: fontsConfig,
  integrations: [
    react(),
    sitemap(),
    AutoImport({
      imports: [
        "@/shortcodes/Button",
        "@/shortcodes/Accordion",
        "@/shortcodes/Notice",
        "@/shortcodes/Video",
        "@/shortcodes/Youtube",
        "@/shortcodes/Tabs",
        "@/shortcodes/Tab",
      ],
    }),
    mdx(),
    maintenanceIntegration,
  ],
  markdown: {
    remarkPlugins: [remarkToc, [remarkCollapse, { test: "Table of contents" }]],
    shikiConfig: { theme: "one-dark-pro", wrap: true },
  },
});
