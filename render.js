// =====================================================================
// render.js — carga book2.html en Chromium (Paged.js), mide el llenado
// de cada página por capítulo (metrics.json) y, con --pdf <ruta>,
// imprime el PDF final.
// =====================================================================
const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const pdfIdx = args.indexOf("--pdf");
const pdfPath = pdfIdx >= 0 ? args[pdfIdx + 1] : null;

(async () => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: [
      "--allow-file-access-from-files",
      "--disable-web-security",
      "--font-render-hinting=none",
      "--force-color-profile=srgb"
    ]
  });
  const page = await browser.newPage();
  page.on("console", (m) => { if (m.type() === "error") console.error("[pg]", m.text()); });
  await page.setViewport({ width: 1200, height: 1600 });

  const url = "file:///" + path.join(__dirname, "book2.html").replace(/\\/g, "/");
  await page.goto(url, { waitUntil: "networkidle0", timeout: 120000 });
  await page.waitForFunction("window.__pagedDone && window.__decoDone", { timeout: 420000, polling: 400 });

  const metrics = await page.evaluate(() => {
    const pages = Array.from(document.querySelectorAll(".pagedjs_page"));
    return pages.map((pg, i) => {
      const content = pg.querySelector(".pagedjs_page_content");
      if (!content) return { page: i + 1, kind: "empty", fill: 0, ch: null };
      const cr = content.getBoundingClientRect();
      let maxBottom = cr.top;
      content.querySelectorAll("p, h1, h2, li, img, .ch-num, .ch-orn, .tomo-inner, .fin-inner, .ht-inner, .legal-inner, .toc-cols").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.bottom > maxBottom) maxBottom = r.bottom;
      });
      const sec = content.querySelector("section[data-ch]");
      let kind = "other";
      if (content.querySelector("section.cover")) kind = "cover";
      else if (content.querySelector("section.tomo")) kind = "tomo";
      else if (content.querySelector("section.fin")) kind = "fin";
      else if (content.querySelector("section.front")) kind = "front";
      else if (sec) kind = "ch";
      return {
        page: i + 1,
        kind,
        ch: sec ? Number(sec.dataset.ch) : null,
        fill: Math.max(0, Math.min(1.2, (maxBottom - cr.top) / cr.height))
      };
    });
  });

  fs.writeFileSync(path.join(__dirname, "metrics.json"), JSON.stringify(metrics, null, 1));
  const chPages = metrics.filter((m) => m.kind === "ch").length;
  console.log("páginas:", metrics.length, "| de capítulo:", chPages);

  if (pdfPath) {
    await page.pdf({
      path: pdfPath,
      printBackground: true,
      preferCSSPageSize: true,
      timeout: 300000
    });
    console.log("PDF:", pdfPath);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
