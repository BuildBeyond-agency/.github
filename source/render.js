// Renders the profile panels in source/cards.html to profile/assets/*.png at 2x.
// usage: PW_CORE=<path to playwright-core> CHROME=<chrome.exe> node source/render.js
const path = require("path");
const { chromium } = require(process.env.PW_CORE || "playwright-core");
const exe = process.env.CHROME || path.join(process.env.LOCALAPPDATA, "ms-playwright/chromium-1248/chrome-win64/chrome.exe");
const src = "file:///" + path.resolve(__dirname, "cards.html").split(path.sep).join("/");
const out = path.resolve(__dirname, "../profile/assets");
(async () => {
  const b = await chromium.launch({ executablePath: exe });
  const p = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 2 });
  for (const card of ["services", "store", "process", "footer"]) {
    await p.goto(`${src}?card=${card}`);
    await p.evaluate(() => window.ready);
    await p.waitForTimeout(300);
    await p.locator("#card").screenshot({ path: path.join(out, `${card}.png`), omitBackground: true });
    console.log("rendered", card);
  }
  await b.close();
})();
