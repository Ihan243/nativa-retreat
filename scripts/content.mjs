import { readFileSync } from "node:fs";
import { load } from "cheerio";
export const stays = JSON.parse(readFileSync("data/stays.json", "utf8"));
export const screen = (name) =>
  load(
    readFileSync(
      "stitch_nativa_boutique_retreat_website/nativa_" + name + "/code.html",
      "utf8",
    ),
  );
export const photoNames = {
  "3dopNXpd_qKZlgUu5Bjc": "valley",
  "rL6gWtxXgwt3KnO-qmFQ": "forest-suite",
  "zB51xJZWyuzI-Fl8Pwew": "canopy-villa",
  "bnCs6cxws-u3ir02mmTA": "private-retreat",
  "3GdSd7O29xPtW1tIKm4k": "pool",
  YEcRwDfnP7H56fgy9iZg: "dining",
  C_sicEfeCr0ZvGn728Xy: "dish",
  hL7E8xNL3Xm2ivjmO920: "trail",
  wkZ8l880Nqp0qqsuYOtg: "birds",
  "Grlkf31kN-XSMSuhs-zh": "springs",
  "9gj6_7a5makUU0mtkSKg": "pavilion",
  eOyTvA3c2NPrMcIIXBGQ: "rainforest",
};
export const photo = (name) => "/images/" + name + ".webp";
export const routes = {
  homepage: "/",
  "accommodation-catalogue": "/stay",
  experiences: "/experiences",
  dining: "/dining",
  "wellness-facilities": "/wellness",
  "about-location": "/about",
  gallery: "/gallery",
  "contact-availability": "/availability",
};
export const choices = stays
  .map(
    (s) =>
      '<option value="' +
      s.slug +
      '" data-rate="' +
      s.rate +
      '" data-capacity="' +
      s.capacity +
      '">' +
      s.name +
      "</option>",
  )
  .join("");
export const faq = screen("contact_availability")("details")
  .parent()
  .toString();
export const slugs = [
  "trail-walks",
  "birdwatching",
  "thermal-springs",
  "volcanic-valley",
  "cacao-kitchen",
  "forest-breathwork-and-craft",
];
export const itineraries = [
  [
    "Follow a shaded path beside the ravine. Pause at the hanging bridge to listen for birds before returning along the fern-lined ridge.",
    "El recorrido sigue la quebrada bajo la sombra. En el puente colgante hay una pausa para escuchar las aves antes de volver por la loma de helechos.",
  ],
  [
    "Meet before sunrise for a quiet walk to a canopy lookout. Binoculars, a field notebook and time to listen are part of the outing.",
    "La salida comienza antes del amanecer con un paseo hasta un mirador. La actividad incluye binoculares, una libreta de campo y tiempo para escuchar.",
  ],
  [
    "Walk down to the water, rest on the shaded terrace and take an unhurried dip before returning for tea.",
    "Baja hasta el agua, descansa en la terraza a la sombra y disfruta de un baño antes de volver para tomar una infusión.",
  ],
  [
    "Spend the morning walking between volcanic rock and forest clearings, with stops to sketch the valley and share a picnic.",
    "La mañana transcurre entre rocas volcánicas y claros del bosque, con pausas para dibujar el valle y compartir un pícnic.",
  ],
  [
    "Visit the herb garden, crack roasted cacao beans and finish at the communal table with a cup of freshly ground cacao.",
    "Visita el jardín de hierbas, abre granos de cacao tostado y termina en la mesa común con una taza de cacao recién molido.",
  ],
  [
    "Begin with guided breathing on the open deck. A clay workshop follows, drawing its shapes from leaves gathered along the trail.",
    "Comienza con respiración guiada en la terraza. Después se trabaja la arcilla tomando como modelo las hojas recogidas en el sendero.",
  ],
];
export const chapter = (title, body) =>
  '<section class="chapter"><h2>' + title + "</h2>" + body + "</section>";
export const link = (url, label) =>
  '<a class="text-link" href="' +
  url +
  '">' +
  label +
  ' <span aria-hidden="true">→</span></a>';
