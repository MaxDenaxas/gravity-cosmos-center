import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { pageMeta } from "./src/data/seo";

/**
 * Η διεύθυνση του σάιτ ορίζεται ΜΟΝΟ εδώ (προεπιλογή) ή με τη μεταβλητή περιβάλλοντος VITE_SITE_URL.
 * Από εδώ προέρχονται: canonical ανά σελίδα, og:url, og:image, JSON-LD, sitemap.xml και robots.txt.
 * Όταν αλλάξει η διεύθυνση (π.χ. νέο domain), αλλάζει μόνο αυτή η γραμμή ή η μεταβλητή.
 */
const DEFAULT_SITE_URL = "https://gravity-cosmos-center.pages.dev";

/** Αντικαθιστά το {{SITE_URL}} στο index.html και δημιουργεί sitemap.xml και robots.txt στο build. */
const siteFiles = (siteUrl: string): Plugin => ({
  name: "site-files",
  transformIndexHtml(html) {
    return html.replaceAll("{{SITE_URL}}", siteUrl);
  },
  generateBundle() {
    const urls = Object.keys(pageMeta)
      .map((route) => `  <url><loc>${siteUrl}${route === "/" ? "/" : route}</loc></url>`)
      .join("\n");
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    });
    this.emitFile({
      type: "asset",
      fileName: "robots.txt",
      source: [
        "User-agent: Googlebot",
        "Allow: /",
        "",
        "User-agent: Bingbot",
        "Allow: /",
        "",
        "User-agent: Twitterbot",
        "Allow: /",
        "",
        "User-agent: facebookexternalhit",
        "Allow: /",
        "",
        "User-agent: *",
        "Allow: /",
        "",
        `Sitemap: ${siteUrl}/sitemap.xml`,
        "",
      ].join("\n"),
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const siteUrl = (loadEnv(mode, process.cwd(), "VITE_").VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");

  return {
    server: {
      host: "localhost",
      port: 8080,
    },
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    plugins: [react(), siteFiles(siteUrl)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
