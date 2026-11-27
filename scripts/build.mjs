import { optimizeImages } from "./images.mjs";
import fs from "node:fs";
import path from "node:path";
import { screen, routes, photoNames, photo, stays, slugs } from "./content.mjs";
import { compose } from "./pages.mjs";
const dictionary = JSON.parse(fs.readFileSync("data/es.json", "utf8"));
const pages = {
  "/": "homepage",
  "/stay": "accommodation_catalogue",
  "/experiences": "experiences",
  "/dining": "dining",
  "/wellness": "wellness_facilities",
  "/facilities": "wellness_facilities",
  "/gallery": "gallery",
  "/location": "about_location",
  "/about": "about_location",
  "/contact": "contact_availability",
  "/availability": "contact_availability",
  "/privacy": "about_location",
};
for (const s of stays) pages["/stay/" + s.slug] = "accommodation_details";
for (const slug of slugs) pages["/experiences/" + slug] = "experiences";
fs.mkdirSync("dist/fonts", { recursive: true });
fs.cpSync("public", "dist", { recursive: true });
await optimizeImages();
for (const font of ["cormorant-garamond", "manrope", "inter"]) {
  fs.copyFileSync(
    "node_modules/@fontsource-variable/" +
      font +
      "/files/" +
      font +
      "-latin-wght-normal.woff2",
    "dist/fonts/" + font + ".woff2",
  );
  fs.copyFileSync(
    "node_modules/@fontsource-variable/" + font + "/LICENSE",
    "dist/fonts/" + font + "-LICENSE.txt",
  );
}
const home = screen("homepage");
const origin = process.env.SITE_ORIGIN || (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "https://nativa.example");
const paths = [];
for (const [route, template] of Object.entries(pages))
  for (const es of [false, true]) {
    const $ = screen(template),
      lang = es ? "es" : "en",
      t = (en, spanish) => (es ? spanish : en);
    const prefix = es ? "/es" : "",
      url = prefix + route;
    const local = (href) => (href.startsWith("/") ? prefix + href : href);
    $("head").empty();
    $("body script").remove();
    $("header").replaceWith(home("header").toString());
    $("footer").replaceWith(home("footer").toString());
    $("footer span")
      .filter((_, e) => $(e).text().startsWith("+506"))
      .remove();
    $("footer span")
      .filter((_, e) => $(e).text().includes("Instagram"))
      .replaceWith(
        '<a href="/privacy">' +
          t("Privacy policy", "Política de privacidad") +
          "</a>",
      );
    $("footer span")
      .filter((_, e) => $(e).text().includes("concierge@"))
      .replaceWith(
        '<a href="/contact">' +
          t("Contact the retreat", "Contactar al refugio") +
          "</a>",
      );
    $('footer a[href*="WellnessFacilities"]').after(
      '<a href="/facilities">' + t("Facilities", "Instalaciones") + "</a>",
    );
    $('footer a[href*="AboutLocation"]').after(
      '<a href="/location">' + t("Location", "Ubicación") + "</a>",
    );
    $("header nav a").each((_, e) => {
      if ($(e).text() === "Contact") $(e).attr("href", "/contact");
    });
    compose($, route, t, es);
    $("a[href],form[action]").each((_, e) => {
      const attr = e.name === "form" ? "action" : "href";
      let href = $(e).attr(attr);
      if (href.startsWith("../")) href = routes[href.split("/")[1]] || "/stay";
      $(e).attr(attr, local(href));
      if (e.name === "a" && href === route) $(e).attr("aria-current", "page");
    });
    const target = (es ? "" : "/es") + route;
    $("#lang-toggle").replaceWith(
      '<a href="' +
        target +
        '" id="language" hreflang="' +
        (es ? "en" : "es") +
        '" aria-label="' +
        t("Cambiar a español", "Switch to English") +
        '">EN / ES</a>',
    );
    $("header nav").attr("id", "primary-nav");
    $("header > div > div")
      .last()
      .append(
        '<button id="menu" aria-expanded="false" aria-controls="primary-nav" aria-label="' +
          t("Menu", "Menú") +
          '">☰</button>',
      );
    $("main").attr({ id: "content", tabindex: "-1" });
    $("body").prepend(
      '<a class="skip-link" href="#content">' +
        t("Skip to content", "Ir al contenido") +
        "</a>",
    );
    $("img").each((i, e) => {
      const img = $(e),
        src = img.attr("src") || "";
      if (src.startsWith("https:"))
        img.attr("src", photo(photoNames[src.slice(-20)]));
      if (i > 0 && !img.parents("#forest").length) img.attr("loading", "lazy");
      const full = img.attr("src");
      const imageDescriptions = {
        "/images/birds.webp": t(
          "Kingfisher perched on a branch",
          "Martín pescador posado en una rama",
        ),
        "/images/valley.webp": t(
          "Arenal Volcano under a cloudy sky",
          "Volcán Arenal bajo un cielo nublado",
        ),
        "/images/pool.webp": t(
          "Infinity pool and terrace",
          "Piscina infinita y terraza",
        ),
        "/images/springs.webp": t(
          "Waterfall flowing into a forest pool",
          "Cascada que desemboca en una poza del bosque",
        ),
      };
      if (img.attr("alt") && imageDescriptions[full])
        img.attr("alt", imageDescriptions[full]);
      if (full?.endsWith(".webp"))
        img.attr({
          srcset:
            full.replace(".webp", "-small.webp") + " 640w, " + full + " 1500w",
          sizes:
            i === 0 || img.parents("#forest").length
              ? "100vw"
              : "(max-width: 767px) 100vw, 55vw",
        });
      if (full?.endsWith(".webp")) {
        img.wrap("<picture></picture>");
        img.before(
          '<source media="(max-width: 700px)" type="image/avif" srcset="' +
            full.replace(".webp", "-mobile.avif") +
            '">',
        );
      }
      if (i === 0 || img.parents("#forest").length)
        img.attr("fetchpriority", "high");
      img.attr("decoding", "async");
    });
    $(".material-symbols-outlined").each((_, e) =>
      $(e)
        .attr("aria-hidden", "true")
        .text(
          {
            arrow_forward: "→",
            arrow_back: "←",
            check: "✓",
            explore: "✥",
            close: "×",
          }[$(e).text().trim()] || "•",
        ),
    );
    if (es) {
      $("body *").each((_, e) => {
        for (const n of e.children || [])
          if (n.type === "text" && n.data.trim()) {
            const key = n.data.trim(),
              translated =
                dictionary[key] ||
                ($(e).attr("data-en") === key ? $(e).attr("data-es") : null);
            if (translated) n.data = n.data.replace(key, translated);
          }
        for (const a of ["alt", "placeholder", "aria-label", "data-title"]) {
          const val = $(e).attr(a);
          if (dictionary[val]) $(e).attr(a, dictionary[val]);
        }
      });
    }
    $("html").attr("lang", lang);
    const title = $("main h1").first().text().trim() + " | NATIVA";
    const desc =
      $("main p").first().text().trim().slice(0, 185) ||
      t(
        "Explore the fictional NATIVA retreat in La Fortuna.",
        "Explora el refugio ficticio NATIVA en La Fortuna.",
      );
    $("head").append(
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/site.css"><title></title><meta name="description"><meta property="og:title"><meta property="og:description"><meta property="og:type" content="website"><meta property="og:image"><script type="module" src="/site.js"></script>',
    );
    $("title").text(title);
    $('meta[name=description],meta[property="og:description"]').attr(
      "content",
      desc,
    );
    $('meta[property="og:title"]').attr("content", title);
    $('meta[property="og:image"]').attr(
      "content",
      new URL(
        $("main img").first().attr("src") || photo("pavilion"),
        origin,
      ).href,
    );
    for (const el of $("*"))
      for (const key of Object.keys(el.attribs))
        if (
          [
            "data-en",
            "data-es",
            "data-stitch-vh",
            "data-design-text-token",
          ].includes(key) ||
          key.startsWith("data-component-")
        )
          $(el).removeAttr(key);
    const dir = path.join("dist", url);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), $.html());
    paths.push(url);
  }

fs.writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths
      .map((p) => "<url><loc>" + new URL(p, origin).href + "</loc></url>")
      .join("") +
    "</urlset>",
);
fs.writeFileSync("dist/robots.txt", "User-agent: *\nDisallow: /\n");
fs.writeFileSync(
  "dist/favicon.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="5" fill="#20372b"/><text x="32" y="48" text-anchor="middle" font-family="Georgia" font-size="48" fill="#f3efe5">N</text></svg>',
);
console.log(paths.length + " localized pages generated.");
