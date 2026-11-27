import fs from "node:fs/promises";
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({
  viewport: { width: 1280, height: 900 },
  reducedMotion: "reduce",
});
const results = [];
try {
  for (const file of (await fs.readdir("dist", { recursive: true })).filter(
    (f) => f.endsWith("index.html"),
  )) {
    const path = "/" + file.replaceAll("\\", "/").replace(/index\.html$/, "");
    if (page.url().startsWith("http"))
      await page.evaluate(() => localStorage.clear());
    await page.goto((process.env.QA_URL || "http://127.0.0.1:4173") + path);
    if (await page.locator("#skip").isVisible())
      await page.locator("#skip").click();
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const violations = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
          },
        })
      ).violations.map((v) => ({
        id: v.id,
        targets: v.nodes.map((n) => n.target),
      })),
    );
    if (violations.length) results.push({ path, violations });
  }
  await fs.mkdir(".qa", { recursive: true });
  await fs.writeFile(
    ".qa/accessibility.json",
    JSON.stringify(results, null, 2),
  );
  console.log(results.length + " pages with automated findings.");
  if (results.length) process.exitCode = 1;
} finally {
  await browser.close();
}
