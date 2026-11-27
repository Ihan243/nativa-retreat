export function destinationMap(t) {
  const lake = t("Lake Arenal", "Lago Arenal"),
    volcano = t("Arenal Volcano", "Volcán Arenal");
  return (
    '<svg class="destination-map" viewBox="0 0 540 205" role="img" aria-label="' +
    t(
      "Regional sketch showing Lake Arenal west of Arenal Volcano and La Fortuna to the east",
      "Croquis regional con el lago Arenal al oeste del volcán Arenal y La Fortuna al este",
    ) +
    '"><rect width="540" height="205" fill="#e8e7d9"/><g fill="none" stroke="#bec3ae" stroke-width="1.4"><path d="M-12 160 Q80 80 164 98 T320 60 T565 7 M-20 183 Q85 98 170 116 T330 76 T570 21 M-8 197 Q88 115 175 135 T340 95 T578 37 M-10 217 Q100 133 182 150 T340 116 T558 61"/><path d="M180 203 Q180 140 248 125 T383 104 T551 90 M214 210 Q212 152 280 141 T404 121 T555 107 M253 220 Q245 168 307 159 T433 135 T555 128"/></g><path d="M0 28 Q38 14 58 33 Q77 52 117 49 Q160 44 179 67 Q163 82 127 73 Q83 64 58 74 Q30 84 0 69Z" fill="#96b6ac"/><path d="M265 124 Q325 149 361 118 T440 97" fill="none" stroke="#976c4b" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M244 123 l17 -26 19 26z" fill="#576c50"/><circle cx="433" cy="98" r="7" fill="#20372b"/><g fill="#20372b" font-family="Georgia,serif" font-size="17"><text x="40" y="102">' +
    lake +
    '</text><text x="207" y="151">' +
    volcano +
    '</text><text x="385" y="80">La Fortuna</text></g><path d="M503 45 l5 -19 5 19 -5 -4z" fill="#20372b"/><text x="508" y="22" text-anchor="middle" font-size="11">N</text></svg>'
  );
}
