import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { load } from "cheerio";
const root = process.env.QA_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const page = await browser.newPage();
const issues = [];
page.on("pageerror", (e) => issues.push(e.message));
page.on("console", (msg) => {
  if (msg.type() === "error") issues.push(msg.text());
});
const external = [];
page.on("request", (r) => {
  if (!r.url().startsWith(root)) external.push(r.url());
});
const go = (p) => page.goto(root + p);
const click = (s) => page.locator(s).first().click();
const value = (s) => page.locator(s).inputValue();
const visible = (s) => page.locator(s).isVisible();
fs.mkdirSync(".qa", { recursive: true });
try {
  const files = fs
    .readdirSync("dist", { recursive: true })
    .filter((x) => x.endsWith("index.html"));
  const widths = [320, 390, 768, 1024, 1280, 1440, 1920];
  const overflows = [];
  for (const file of files) {
    if (page.url().startsWith(root))
      await page.evaluate(() => localStorage.clear());
    const url = "/" + file.replaceAll("\\", "/").replace(/index\.html$/, "");
    const res = await go(url);
    assert.equal(res.status(), 200);
    assert.equal(
      await page.locator("html").getAttribute("lang"),
      url.startsWith("/es/") ? "es" : "en",
    );
    const $ = load(fs.readFileSync(path.join("dist", file), "utf8"));
    assert.equal($("meta[name=robots]").attr("content"), "noindex, nofollow");
    for (const el of $("a[href],img[src]")) {
      const href = el.attribs.href || el.attribs.src;
      if (!href?.startsWith("/")) continue;
      assert.ok(
        fs.existsSync(path.join("dist", new URL(href, root).pathname)),
        href + " in " + url,
      );
    }
    for (const width of widths) {
      await page.setViewportSize({ width, height: 850 });
      const full = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      if (full > width + 1) overflows.push([url, width, full]);
    }
  }
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
  console.log(
    files.length +
      " pages checked; " +
      files.length * widths.length +
      " viewport checks.",
    JSON.stringify(overflows),
  );
  assert.deepEqual(overflows, []);
  await page.setViewportSize({ width: 1440, height: 900 });
  await go("/");
  await page
    .locator(".scene img")
    .first()
    .evaluate((img) => img.decode());
  await page.screenshot({ path: ".qa/forest.png" });
  await page.locator("#enter").press("Enter");
  await page.waitForSelector("#forest", { state: "detached" });
  await page.reload();
  assert.equal(await page.locator("#forest").count(), 0);
  await page.screenshot({ path: ".qa/arrival.png" });
  await page.locator("[name=checkin]").fill("2030-12-10");
  await page.locator("[name=checkout]").fill("2030-12-14");
  await page.selectOption("[name=stay]", "private-retreat");
  await page.selectOption("[name=adults]", "4");
  await click("#quick button");
  assert.equal(await value("#f-stay"), "private-retreat");
  assert.equal(await value("#f-adults"), "4");
  assert.equal(await value("#f-checkout"), "2030-12-14");
  await click("#language");
  assert.equal(await page.locator("html").getAttribute("lang"), "es");
  assert.equal(await value("#f-stay"), "private-retreat");
  const submit = "#inquiry-form button[type=submit]";
  await page.selectOption("#f-stay", "forest-suite");
  await click(submit);
  assert.match(await page.locator("#demo-error").textContent(), /capacidad/);
  await page.selectOption("#f-adults", "2");
  await page.fill("#f-checkin", "2010-01-01");
  await click(submit);
  assert.match(await page.locator("#demo-error").textContent(), /futura/);
  await page.fill("#f-checkin", "2030-12-15");
  await click(submit);
  assert.match(await page.locator("#demo-error").textContent(), /posterior/);
  await page.fill("#f-checkin", "2030-12-10");
  await click(submit);
  assert.match(await page.locator("#demo-error").textContent(), /nombre/);
  await page.fill("#f-name", "Demo Visitante");
  await page.fill("#f-email", "invalido");
  await click(submit);
  assert.match(await page.locator("#demo-error").textContent(), /correo/);
  await page.fill("#f-email", "demo@example.invalid");
  await page.fill("#f-phone", "12345678");
  await click(submit);
  assert.ok(await visible("#review"));
  assert.match(await page.locator("#review").textContent(), /4 noches/);
  await click("#edit");
  await page.fill("#f-checkout", "2030-12-12");
  await click(submit);
  assert.match(await page.locator("#review").textContent(), /920/);
  await click(submit);
  await page.locator("#demo-confirmation").waitFor();
  await go("/gallery");
  await page.waitForURL("**/es/gallery");
  await click("[data-filter=accommodation]");
  assert.equal(await page.locator(".gallery-item:visible").count(), 2);
  await page.locator(".gallery-item:visible").first().press("Enter");
  assert.ok(await visible("#viewer"));
  await page.keyboard.press("ArrowRight");
  assert.match(await page.locator("#caption").textContent(), /2 \/ 2/);
  await page.locator("#viewer").evaluate((el) => {
    for (const [type, x] of [
      ["touchstart", 10],
      ["touchend", 100],
    ])
      el.dispatchEvent(
        new TouchEvent(type, {
          changedTouches: [
            new Touch({ identifier: 1, target: el, clientX: x }),
          ],
        }),
      );
  });
  assert.match(await page.locator("#caption").textContent(), /1 \/ 2/);
  await page.keyboard.press("Escape");
  assert.ok(!(await visible("#viewer")));
  await page.setViewportSize({ width: 390, height: 844 });
  await click("#menu");
  await click('nav a[href="/es/stay"]');
  await click('article a[href="/es/stay/forest-suite"]');
  await click("aside a");
  assert.equal(await value("#f-stay"), "forest-suite");
  await page.screenshot({ path: ".qa/inquiry-mobile.png" });
  await go("/es/");
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await click("#skip");
  assert.ok(!(await visible("#forest")));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await click("#enter");
  await page.waitForSelector("#forest", { state: "detached", timeout: 700 });
  assert.deepEqual(issues, []);
  assert.deepEqual(external, []);
  console.log(
    "PASS: routes, internal targets, responsive widths, session intro, skip, reduced motion, language, menu, gallery keyboard and swipe, stay prefill, dates, capacity, input validation, review, edit and local confirmation. No console errors or external requests.",
  );
} finally {
  await browser.close();
}
