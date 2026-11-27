const es = document.documentElement.lang === "es";
const t = (english: string, spanish: string) => (es ? spanish : english);
const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector);
const all = <T extends HTMLElement = HTMLElement>(selector: string) =>
  Array.from(document.querySelectorAll<T>(selector));
const language = get<HTMLAnchorElement>("#language")!;
language.href += location.search + location.hash;
try {
  if (!es && localStorage.getItem("nativa-language") === "es")
    location.replace(
      "/es" + location.pathname + location.search + location.hash,
    );
  if (es) localStorage.setItem("nativa-language", "es");
} catch {
  /* The site works with storage disabled. */
}
language.addEventListener("click", () => {
  try {
    localStorage.setItem("nativa-language", es ? "en" : "es");
  } catch {
    /* Optional storage. */
  }
});
const menu = get<HTMLButtonElement>("#menu")!;
const nav = get("#primary-nav")!;
function toggleMenu(open: boolean) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const forest = get<HTMLDialogElement>("#forest");
if (forest) {
  let visited = false;
  try {
    visited = sessionStorage.getItem("nativa-forest") === "1";
  } catch {
    /* Optional storage. */
  }
  if (!visited && !location.hash) {
    const canopy = forest.querySelector(".layer-canopy-bg picture");
    for (const leaf of forest.querySelectorAll(
      ".layer-leaf-left,.layer-leaf-right",
    ))
      if (canopy) leaf.replaceChildren(canopy.cloneNode(true));
    forest.showModal();
    get("#enter")!.focus({ preventScroll: true });
    function arrive() {
      try {
        sessionStorage.setItem("nativa-forest", "1");
      } catch {
        /* Optional storage. */
      }
      forest!.close();
      forest!.remove();
      get("#content")?.focus({ preventScroll: true });
    }
    get("#skip")!.onclick = arrive;
    forest.oncancel = (e) => {
      e.preventDefault();
      arrive();
    };
    get("#enter")!.onclick = () => {
      if (forest.classList.contains("leaving")) return;
      forest.classList.add("leaving");
      window.setTimeout(arrive, reduced.matches ? 0 : 1920);
    };
    if (!reduced.matches)
      forest.onpointermove = (e) => {
        forest.style.setProperty(
          "--px",
          (e.clientX / innerWidth - 0.5) * 12 + "px",
        );
        forest.style.setProperty(
          "--py",
          (e.clientY / innerHeight - 0.5) * 8 + "px",
        );
      };
  } else forest.remove();
}
if (!reduced.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
  });
  all("main section:not(:first-child) h2,main article").forEach((el, i) => {
    el.style.setProperty("--delay", (i % 3) * 55 + "ms");
    observer.observe(el);
  });
}
const viewer = get<HTMLDialogElement>("#viewer");
if (viewer) {
  const items = all(".gallery-item"),
    filters = all<HTMLButtonElement>(".filter-tab");
  let list = items,
    index = 0,
    touch = 0;
  function show(i: number) {
    index = (i + list.length) % list.length;
    const thumb = list[index].querySelector("img")!,
      image = viewer!.querySelector("img")!;
    image.src = thumb.src;
    image.alt = thumb.alt;
    if (!reduced.matches)
      image.animate([{ opacity: 0.45 }, { opacity: 1 }], { duration: 250 });
    get("#caption")!.textContent =
      index +
      1 +
      " / " +
      list.length +
      " · " +
      (list[index].dataset.title || thumb.alt);
  }
  function filter(value: string) {
    for (const el of items)
      el.hidden = value !== "all" && el.dataset.cat !== value;
    for (const el of filters)
      el.setAttribute("aria-pressed", String(el.dataset.filter === value));
    list = items.filter((el) => !el.hidden);
  }
  filter("all");
  filters.forEach((el) => (el.onclick = () => filter(el.dataset.filter!)));
  for (const el of items) {
    el.onclick = () => {
      show(list.indexOf(el));
      viewer.showModal();
    };
    if (el.tagName !== "BUTTON")
      el.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.click();
        }
      };
  }
  get("#close-view")!.onclick = () => viewer.close();
  get("#prev")!.onclick = () => show(index - 1);
  get("#next")!.onclick = () => show(index + 1);
  viewer.onkeydown = (e) => {
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  };
  viewer.addEventListener(
    "touchstart",
    (e) => {
      touch = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  viewer.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touch;
    if (Math.abs(dx) > 45) show(index + (dx < 0 ? 1 : -1));
  });
}
const dateKey = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
const today = dateKey(new Date());
function nextDay(key: string) {
  const d = new Date(key + "T12:00:00");
  d.setDate(d.getDate() + 1);
  return dateKey(d);
}
const dates = all<HTMLInputElement>("input[type=date]");
if (dates.length === 2) {
  const [arrival, departure] = dates;
  arrival.min = today;
  const sync = () => {
    departure.min = nextDay(arrival.value >= today ? arrival.value : today);
    if (arrival.closest("#quick")) {
      arrival.setCustomValidity(
        arrival.value && arrival.value >= today
          ? ""
          : t(
              "Choose today or a future arrival date.",
              "Elige hoy o una fecha de llegada futura.",
            ),
      );
      departure.setCustomValidity(
        departure.value && departure.value >= departure.min
          ? ""
          : t(
              "Choose a departure date after arrival.",
              "Elige una fecha de salida posterior a la llegada.",
            ),
      );
    }
  };
  arrival.addEventListener("input", sync);
  departure.addEventListener("input", sync);
  sync();
}
const form = get<HTMLFormElement>("#inquiry-form");
if (form) setupInquiry(form);
function setupInquiry(form: HTMLFormElement) {
  const field = (key: string) => get<HTMLInputElement>("#f-" + key)!;
  const cin = field("checkin"),
    cout = field("checkout"),
    adults = field("adults"),
    children = field("children"),
    stay = get<HTMLSelectElement>("#f-stay")!;
  const name = field("name"),
    email = field("email"),
    phone = field("phone"),
    note = form.querySelector("textarea")!;
  const submit = form.querySelector<HTMLButtonElement>("[type=submit]")!,
    edit = get<HTMLButtonElement>("#edit")!,
    review = get("#review")!,
    err = get("#demo-error")!;
  submit.disabled = false;
  let reviewing = false;
  const params = new URLSearchParams(location.search);
  for (const [key, el] of Object.entries({
    checkin: cin,
    checkout: cout,
    adults,
    children,
    stay,
  })) {
    const value = params.get(key);
    if (
      value &&
      (!(el instanceof HTMLSelectElement) ||
        Array.from(el.options).some((o) => o.value === value))
    )
      el.value = value;
  }
  if (!params.get("stay"))
    stay.value =
      Number(adults.value) + Number(children.value) > 3
        ? "private-retreat"
        : "canopy-villa";
  const experience = params.get("experience");
  const names: Record<string, [string, string]> = {
    "trail-walks": ["Trail walks", "Caminatas"],
    birdwatching: ["Birdwatching", "Observación de aves"],
    "thermal-springs": ["Thermal springs", "Aguas termales"],
    "volcanic-valley": ["Volcanic valley", "Valle volcánico"],
    "cacao-kitchen": ["Cacao kitchen", "Cocina con cacao"],
    "forest-breathwork-and-craft": [
      "Breathwork and craft",
      "Respiración y artesanía",
    ],
  };
  if (experience && Object.hasOwn(names, experience))
    note.value =
      t("I am interested in ", "Me interesa la actividad de ") +
      names[experience][Number(es)] +
      ".";
  const nights = () =>
    Math.round((cout.valueAsNumber - cin.valueAsNumber) / 86400000);
  const price = () =>
    new Intl.NumberFormat(es ? "es-CR" : "en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(nights() * Number(stay.selectedOptions[0].dataset.rate));
  function summary() {
    cout.min = nextDay(cin.value >= today ? cin.value : today);
    get("#sum-stay")!.textContent = stay.selectedOptions[0].text;
    get("#sum-dates")!.textContent = [cin.value || "—", cout.value || "—"].join(
      " → ",
    );
    get("#sum-party")!.textContent =
      adults.value +
      t(" adults · ", " adultos · ") +
      children.value +
      t(" children", " niños");
    get("#estimate")!.textContent =
      nights() > 0 && cin.value >= today
        ? nights() +
          t(" nights · Illustrative total ", " noches · Total ilustrativo ") +
          price() +
          " USD"
        : "—";
  }
  function validate(): [HTMLElement, string] | undefined {
    if (!cin.value || cin.value < today)
      return [
        cin,
        t(
          "Choose today or a future arrival date.",
          "Elige hoy o una fecha de llegada futura.",
        ),
      ];
    if (!cout.value || cout.value <= cin.value)
      return [
        cout,
        t(
          "Departure must be after arrival.",
          "La salida debe ser posterior a la llegada.",
        ),
      ];
    if (
      +adults.value < 1 ||
      +children.value < 0 ||
      +adults.value + +children.value >
        Number(stay.selectedOptions[0].dataset.capacity)
    )
      return [
        stay,
        t(
          "Your party exceeds this stay’s capacity. Choose another stay or adjust the guests.",
          "El grupo supera la capacidad. Cambia el alojamiento o la cantidad de huéspedes.",
        ),
      ];
    if (!name.value.trim())
      return [name, t("Enter your full name.", "Escribe tu nombre completo.")];
    if (!email.value || !email.validity.valid)
      return [
        email,
        t(
          "Enter a valid email address.",
          "Escribe un correo electrónico válido.",
        ),
      ];
    if (
      !/^[+\d\s().-]+$/.test(phone.value) ||
      phone.value.replace(/\D/g, "").length < 7
    )
      return [
        phone,
        t(
          "Enter a phone number with at least seven digits.",
          "Escribe un teléfono de al menos siete dígitos.",
        ),
      ];
  }
  const fields = Array.from(
    form.querySelectorAll<HTMLInputElement>("input,select,textarea"),
  );
  function setReview(state: boolean) {
    reviewing = state;
    fields.forEach((el) => (el.disabled = state));
    review.hidden = !state;
    edit.hidden = !state;
    submit.textContent = state
      ? t("Confirm demo inquiry", "Confirmar consulta simulada")
      : t("Review inquiry", "Revisar consulta");
  }
  form.oninput = () => {
    err.classList.add("hidden");
    fields.forEach((el) => el.removeAttribute("aria-invalid"));
    summary();
  };
  summary();
  edit.onclick = () => {
    setReview(false);
    cin.focus();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (submit.disabled) return;
    const problem = validate();
    if (problem) {
      const [el, message] = problem;
      err.textContent = message;
      err.classList.remove("hidden");
      el.setAttribute("aria-invalid", "true");
      el.focus();
      return;
    }
    if (!reviewing) {
      summary();
      review.textContent = [
        stay.selectedOptions[0].text,
        get("#sum-dates")!.textContent,
        get("#sum-party")!.textContent,
        get("#estimate")!.textContent,
        name.value,
        email.value,
        phone.value,
        note.value,
      ]
        .filter(Boolean)
        .join("\n");
      setReview(true);
      review.focus();
      return;
    }
    edit.hidden = true;
    submit.disabled = true;
    submit.textContent = t("Confirming…", "Confirmando…");
    setTimeout(() => {
      submit.hidden = true;
      const done = get("#demo-confirmation")!;
      done.classList.remove("hidden");
      done.tabIndex = -1;
      done.focus();
    }, 450);
  };
}
