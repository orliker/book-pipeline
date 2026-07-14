// Rasteriza páginas del HTML paginado a PNG para revisión visual.
const puppeteer = require("puppeteer-core");
const path = require("path");

const CHROME = "C:/Users/orlai/.cache/puppeteer/chrome/win64-146.0.7680.31/chrome-win64/chrome.exe";
const file = process.argv[2] || "test.html";
const pagesArg = (process.argv[3] || "1,2,3,4,5,6").split(",").map(n => parseInt(n, 10));

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--force-color-profile=srgb"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1300, height: 1000, deviceScaleFactor: 2 });
  await page.goto("file://" + path.resolve(file).replace(/\\/g, "/"), { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 400));
  const els = await page.$$(".pagedjs_pages > .pagedjs_page");
  console.log("pages found:", els.length);
  for (const n of pagesArg) {
    const el = els[n - 1];
    if (!el) { console.log("no page", n); continue; }
    await el.screenshot({ path: `shot_${String(n).padStart(2, "0")}.png` });
    console.log("shot", n);
  }
  await browser.close();
})();
