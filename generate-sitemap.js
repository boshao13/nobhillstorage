// generate-sitemap.js
// Usage: `node generate-sitemap.js`
// Requires: npm i -D sitemap

const fs = require("fs");
const path = require("path");
const { SitemapStream, streamToPromise } = require("sitemap");

// ==== EDIT THESE ====
const HOSTNAME = "https://nobhillstorage.com";
const ROUTES = [
  { url: "/", changefreq: "monthly", priority: 1.0 },
  { url: "/about", changefreq: "yearly", priority: 0.6 },
  { url: "/team", changefreq: "yearly", priority: 0.6 },
];
// ====================

(async () => {
  try {
    const lastmod = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const smStream = new SitemapStream({ hostname: HOSTNAME });

    // Write routes
    ROUTES.forEach((r) => {
      smStream.write({
        url: r.url,
        changefreq: r.changefreq || "monthly",
        priority: r.priority ?? 0.7,
        lastmod,
      });
    });

    // Finish stream
    smStream.end();

    const xml = await streamToPromise(smStream).then((buff) => buff.toString());

    // Ensure /public exists
    const outDir = path.resolve(__dirname, "public");
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

    const outPath = path.join(outDir, "sitemap.xml");
    fs.writeFileSync(outPath, xml, "utf8");

    console.log(`✅ Sitemap generated: ${outPath}`);
  } catch (err) {
    console.error("❌ Failed to generate sitemap:", err);
    process.exit(1);
  }
})();
