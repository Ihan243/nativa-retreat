import { destinationMap } from "./destination.mjs";
import {
  screen,
  stays,
  choices,
  slugs,
  photo,
  chapter,
  link,
  faq,
  itineraries,
} from "./content.mjs";
const experiences = screen("experiences");
const forest = screen("into_the_wild_experience");
export function compose($, route, t, es) {
  const main = $("main");
  const stay = stays.find((s) => route === "/stay/" + s.slug);
  const set = (el, value) =>
    el.removeAttr("data-es").removeAttr("data-en").text(value);
  if (route === "/") {
    const form = $("form").attr({ id: "quick", action: "/availability" });
    form
      .find("input,select")
      .each((i, e) =>
        $(e).attr("name", ["checkin", "checkout", "adults", "stay"][i]),
      );
    form
      .find("select")
      .last()
      .html(
        '<option value="">' +
          t("All sanctuaries", "Todos los refugios") +
          "</option>" +
          choices,
      );
    form.find("input").removeAttr("value").attr("required", "");
    const intro =
      '<dialog id="forest" aria-labelledby="forest-brand"><div class="scene" aria-hidden="true">' +
      forest(
        ".layer-canopy-bg,.layer-mid-foliage,.layer-leaf-left,.layer-leaf-right",
      ).toString() +
      '<div class="shade"></div></div><button id="skip">' +
      t("Skip Intro", "Omitir intro") +
      ' ↗</button><div class="invitation"><small>La Fortuna · Costa Rica</small><p id="forest-brand">NATIVA</p><h2>' +
      t("Somewhere closer to nature.", "Un lugar más cerca de la naturaleza.") +
      '</h2><button id="enter">' +
      t("Explore", "Explorar") +
      "　→</button></div></dialog>";
    $("body").append(intro);
    const guides = [
      [
        "facilities",
        "pool",
        t("Wellness & facilities", "Bienestar e instalaciones"),
      ],
      ["gallery", "pavilion", t("Visual archive", "Archivo visual")],
      ["location", "valley", t("La Fortuna & arrival", "La Fortuna y llegada")],
    ];
    main
      .find("section")
      .last()
      .before(
        chapter(
          t("Around the retreat", "En el refugio"),
          '<div class="guide-grid">' +
            guides
              .map(
                ([url, img, title]) =>
                  '<a href="/' +
                  url +
                  '"><img loading="lazy" alt="" src="' +
                  photo(img) +
                  '"><h3>' +
                  title +
                  " ↗</h3></a>",
              )
              .join("") +
            "</div>" +
            faq,
        ),
      );
  }
  if (route === "/" || route === "/stay") {
    $('a[href*="accommodation-details"]').each((i, e) => {
      const s = stays[i];
      $(e).attr("href", "/stay/" + s.slug);
      if (route === "/stay")
        $(e)
          .parent()
          .after(
            link(
              "/availability?stay=" + s.slug,
              t("Request availability", "Solicitar disponibilidad"),
            ),
          );
    });
    main.find("article").each((i, e) => {
      const s = stays[i],
        entry = $(e);
      entry.find("h2,h3").first().text(s.name);
      set(
        entry.find("p[data-en]").first(),
        (route === "/stay" ? s.description : s.summary)[Number(es)],
      );
      const guests = s.capacity + " " + t("guests", "huéspedes");
      if (route === "/stay") {
        const specs = entry.find(".grid-cols-3 p");
        specs.eq(0).text(guests);
        specs.eq(1).text(s.beds[Number(es)]);
        specs.eq(2).text(s.area + " m²");
        entry
          .find("p.font-headline.tabular-nums")
          .text("$" + s.rate + " USD / " + t("night", "noche"));
        entry
          .find(".flex.flex-wrap span")
          .each((j, n) => set($(n), s.amenities[j]));
      } else {
        entry
          .find("[data-design-text-token=label-sm]")
          .first()
          .text(guests + " · " + s.area + " m² · " + s.beds[Number(es)]);
      }
    });
    if (route === "/")
      main.find("article").each((i, e) => {
        const s = stays[i];
        if (s)
          set(
            $(e)
              .find("span")
              .filter((_, n) => $(n).text().includes("USD"))
              .first(),
            t("Illustrative", "Ilustrativa") +
              " · $" +
              s.rate +
              " USD / " +
              t("night", "noche"),
          );
      });
  }
  if (stay) {
    const hero = main.find("section").first();
    hero.find("img").attr({ src: photo(stay.slug), alt: stay.name });
    hero.find("h1").text(stay.name);
    set(
      hero.find("[data-en]").first(),
      t("Private sanctuary", "Refugio privado"),
    );
    hero
      .find(".tabular-nums")
      .text("$" + stay.rate + " USD / " + t("night", "noche"));
    const detail = main.find("section").eq(1);
    const specs = detail.find(".grid.grid-cols-2").first().find("p");
    specs.eq(0).text(stay.capacity + " " + t("guests", "huéspedes"));
    specs.eq(1).text(stay.beds[Number(es)]);
    specs.eq(2).text(stay.area + " m²");
    specs.eq(3).parent().remove();
    set(detail.find("h2"), stay.headline[Number(es)]);
    set(detail.find("h2 + p"), (stay.story || stay.description)[Number(es)]);
    detail
      .find("ul")
      .first()
      .html(
        stay.amenities.map((a) => "<li>✓ <span>" + a + "</span></li>").join(""),
      );
    detail.find("img").each((j, n) => {
      const img = $(n);
      img.attr({
        src: photo(j === 0 ? stay.slug : "pool"),
        alt: j === 0 ? stay.name : t("Retreat pool", "Piscina del refugio"),
      });
      img.wrap('<button class="gallery-item" type="button"></button>');
    });
    set(
      detail.find("aside h3").first(),
      t("Plan your stay", "Planifica tu estancia") + " · " + stay.name,
    );
    set(
      detail.find("aside p").first(),
      t("Illustrative nightly rate", "Tarifa ilustrativa por noche") +
        " · $" +
        stay.rate +
        " USD",
    );
    $('aside a,header a[href*="ContactAvailability"]').attr(
      "href",
      "/availability?stay=" + stay.slug,
    );
    main
      .find("section")
      .last()
      .find("a")
      .each((j, e) => {
        const s = stays.filter((s) => s !== stay)[j];
        $(e).attr("href", "/stay/" + s.slug);
        $(e)
          .find("img")
          .attr({ src: photo(s.slug), alt: "" });
        $(e).find("h4").text(s.name);
        set(
          $(e).find("p"),
          s.area + " m² · $" + s.rate + " USD / " + t("night", "noche"),
        );
      });
  }
  if (route === "/experiences")
    main
      .find("article a")
      .each((i, e) => $(e).attr("href", "/experiences/" + slugs[i]));
  if (route.startsWith("/experiences/")) {
    const i = slugs.indexOf(route.split("/").pop()),
      card = experiences("article").eq(i);
    const heading = card.find("h2"),
      intro = card.find("p").first();
    main.html(
      '<section class="feature"><img src="' +
        card.find("img").attr("src") +
        '" alt=""><div><small>' +
        t("Illustrative experience", "Experiencia ilustrativa") +
        "</small><h1>" +
        heading.text() +
        "</h1></div></section>" +
        chapter(
          t("The outing", "El recorrido"),
          "<p>" +
            intro.text() +
            "</p><p>" +
            itineraries[i][Number(es)] +
            "</p>" +
            link(
              "/contact?experience=" + slugs[i],
              t("Ask about this outing", "Consultar sobre esta salida"),
            ),
        ),
    );
  }
  if (route === "/availability" || route === "/contact") {
    const f = $("#inquiry-form");
    f.find("button[type=submit]").attr("disabled", "");
    f.prepend(
      "<noscript>" +
        t(
          "Enable JavaScript to preview the inquiry.",
          "Activa JavaScript para probar la consulta.",
        ) +
        "</noscript>",
    );
    f.attr({ novalidate: "", "aria-describedby": "form-note" });
    main.find("h1 + p").attr("id", "form-note");
    f.find("input[type=date]").removeAttr("value");
    $("#f-stay").html(choices);
    for (const [id, start, end, def] of [
      ["adults", 1, 6, 2],
      ["children", 0, 5, 0],
    ])
      $("#f-" + id).html(
        Array.from(
          { length: end - start + 1 },
          (_, j) =>
            "<option " +
            (j + start === def ? "selected" : "") +
            ">" +
            (j + start) +
            "</option>",
        ).join(""),
      );
    $("#f-phone").removeAttr("placeholder").attr("required", "");
    $("#f-name").attr("autocomplete", "name");
    $("#f-email").attr("autocomplete", "email");
    $("#f-phone").attr("autocomplete", "tel");
    set(
      f.find("button[type=submit] span"),
      t("Review inquiry", "Revisar consulta"),
    );
    f.find("button[type=submit]").before(
      '<div id="review" tabindex="-1" hidden></div>',
    );
    f.find("button[type=submit]").after(
      '<button id="edit" type="button" class="text-link" hidden>' +
        t("Edit details", "Modificar datos") +
        "</button>",
    );
    $("#sum-party").parent().after('<p id="estimate" aria-live="polite"></p>');
    set(
      $("#sum-party").parent().parent().next(),
      t(
        "Illustrative estimate only. No payment or booking.",
        "Estimación ilustrativa. Sin cobros ni reservas.",
      ),
    );
    main
      .find("p")
      .filter((_, e) => $(e).text().includes("+506"))
      .remove();
    $("#sum-stay,#sum-dates,#sum-party").text("—");
    if (route === "/contact")
      set(
        main.find("h1"),
        t("Contact the retreat.", "Contacta con el refugio."),
      );
  }
  if (route === "/location" || route === "/about") {
    if (route === "/location")
      main.find(".material-symbols-outlined").replaceWith(destinationMap(t));
    const extra =
      route === "/location"
        ? chapter(
            t("Getting here", "Cómo llegar"),
            "<details><summary>" +
              t(
                "How would I reach La Fortuna?",
                "¿Cómo llegaría a La Fortuna?",
              ) +
              "</summary><p>" +
              t(
                "The illustrative routes begin at the San José or Liberia airports. The map marks the destination region.",
                "Las rutas ilustrativas parten de los aeropuertos de San José o Liberia. El mapa señala la región del destino.",
              ) +
              "</p></details>",
          )
        : chapter(
            t(
              "A place shaped by its surroundings",
              "Un refugio que nace de su entorno",
            ),
            "<p>" +
              t(
                "NATIVA began as a design study in how to inhabit a forest lightly. Long rooflines shelter open terraces. Timber screens filter afternoon light, and paths follow the contours of the ground. In this imagined retreat, hospitality begins at the shared table.",
                "NATIVA nació como un estudio sobre cómo habitar el bosque con delicadeza. Los aleros protegen terrazas abiertas. Las celosías de madera filtran la luz de la tarde y los senderos siguen el relieve. En este refugio imaginario, la hospitalidad comienza en la mesa compartida.",
              ) +
              "</p>" +
              link(
                "/location",
                t("Explore the destination", "Explorar el destino"),
              ),
          );
    if (route === "/about") main.find("section").eq(1).remove();
    main.append(extra);
  }
  if (route === "/facilities")
    main.append(
      chapter(
        t("The dining pavilion", "El pabellón gastronómico"),
        "<p>" +
          t(
            "An open-sided dining room connects the garden to the evening table.",
            "Un comedor abierto comunica el jardín con la mesa de la cena.",
          ) +
          "</p>" +
          link("/dining", t("Explore dining", "Descubrir gastronomía")),
      ),
    );
  if (route === "/privacy")
    main
      .html(
        chapter(
          t("Privacy", "Privacidad"),
          "<p>" +
            t(
              "Your inquiry stays in this browser tab. Closing or reloading the page clears the form. Only your language preference is saved locally. The intro uses session storage to remember when you have explored the forest.",
              "Tu consulta permanece en esta pestaña. Al cerrar o recargar la página se borra el formulario. Solo se guarda localmente tu preferencia de idioma. La introducción usa el almacenamiento de sesión para recordar tu visita al bosque.",
            ) +
            "</p>",
        ),
      )
      .find("h2")
      .each((_, e) => $(e).replaceWith("<h1>" + $(e).text() + "</h1>"));
  if (route === "/gallery" || stay) {
    $(".filter-tab").parent().attr("role", "group");
    $("#lightbox").remove();
    $(".gallery-item").each((_, e) => {
      $(e).removeAttr("data-src").attr({ role: "button", tabindex: "0" });
    });
    main.append(
      '<dialog id="viewer" aria-label="' +
        t("Photo viewer", "Visor de fotografías") +
        '"><button id="close-view">' +
        t("Close", "Cerrar") +
        ' ×</button><img alt=""><div class="view-tools"><button id="prev" aria-label="' +
        t("Previous", "Anterior") +
        '">←</button><p id="caption" aria-live="polite"></p><button id="next" aria-label="' +
        t("Next", "Siguiente") +
        '">→</button></div></dialog>',
    );
  }
}
