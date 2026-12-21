import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/**
 * Εικόνα κοινοποίησης (og:image / twitter:image). Οι μετα-ετικέτες εικόνας θέλουν ΑΠΟΛΥΤΗ διεύθυνση.
 * Ορίζεται με τη μεταβλητή VITE_SITE_URL (π.χ. στο Cloudflare Pages ή σε αρχείο .env).
 * Αν δεν οριστεί, οι ετικέτες εικόνας παραλείπονται (δεν μπαίνει εικασία).
 */
const shareImageMeta = (siteUrl: string | undefined): Plugin => ({
  name: 'share-image-meta',
  transformIndexHtml(html) {
    if (!siteUrl) return html;
    const image = `${siteUrl.replace(/\/+$/, '')}/og-image.jpg`;
    const tags = [
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:image" content="${image}" />`,
    ].join('\n    ');
    return html.replace('</head>', `  ${tags}\n  </head>`);
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "localhost",
    port: 8080,
  },
  plugins: [
    react(),
    shareImageMeta(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
