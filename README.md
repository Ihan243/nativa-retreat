# NATIVA — Boutique Retreat

Demostración comercial bilingüe de AB Studio para un alojamiento ficticio en La Fortuna, Costa Rica. La versión en inglés se sirve desde la raíz y la española desde `/es/`. Las dos versiones incluyen HTML completo, títulos, descripciones y metadatos Open Graph propios.

## Instalación y ejecución

Utiliza Node.js 22.19 o posterior y npm. Desde la carpeta del proyecto:

```sh
npm ci
npm run dev
```

Abre http://127.0.0.1:4173. El comando compila el proyecto y sirve el resultado. Después de editar una pantalla, ejecuta `npm run build` para actualizar la vista. La variable `PORT` permite elegir otro puerto.

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Comprueba el código del generador y el cliente. |
| `npm run typecheck` | Comprueba el cliente TypeScript con modo estricto. |
| `npm run build` | Genera 42 documentos HTML, variantes de imágenes, fuentes, CSS, JS, favicon, sitemap y robots en `dist/`. |
| `npm run preview` | Sirve la compilación existente por HTTP local. |
| `npm run qa` | Ejecuta las pruebas funcionales y responsive con el servidor local activo. |
| `node scripts/accessibility.mjs` | Ejecuta axe en ambas versiones de las páginas. |

Las pruebas usan Playwright Core. En Windows buscan Chrome en su ruta habitual. Define `CHROME_PATH` con la ruta a Chrome o Chromium para otros entornos. Define `QA_URL` para probar otro servidor local. Las capturas e informes de prueba se guardan en `.qa/`. Las fechas de prueba de la consulta se fijan en diciembre de 2030.

## Arquitectura y datos

El generador estático conserva los HTML exportados como plantillas de compilación. Cheerio compone cada vista, normaliza los enlaces y genera las dos variantes de idioma. Tailwind compila los tokens de Stitch en una hoja local. El cliente TypeScript se ocupa de las interacciones. No hay servidor de aplicación ni dependencias de JavaScript que el navegador deba descargar desde un CDN.

| Ubicación | Contenido |
| --- | --- |
| `stitch_nativa_boutique_retreat_website/` | Once pantallas originales, sistema de diseño, handoff y especificación de movimiento. El generador necesita esta carpeta. |
| `scripts/build.mjs` | Rutas, componentes de cabecera y pie, localización, SEO y salida estática. |
| `scripts/pages.mjs`, `content.mjs` y `destination.mjs` | Composición de las páginas, itinerarios y croquis regional. |
| `data/stays.json` | Identificador, nombre, capacidad, camas, área, tarifa USD, amenidades y textos de los tres alojamientos. El mismo registro alimenta las fichas y el cálculo estimado. |
| `data/es.json` | Traducciones del material de Stitch, incluidos textos alternativos y etiquetas accesibles. |
| `public/images/` y `data/photo-sources.json` | Imágenes locales y procedencia. Los identificadores numéricos corresponden a fotos de images.unsplash.com/photo-{identificador}. |
| `scripts/images.mjs` | Sharp genera WebP y versiones AVIF para móvil. |
| `src/site.ts` y `src/site.css` | Formularios, menús, intro, galerías, movimiento y adaptaciones responsive. |

Las fuentes Cormorant Garamond, Manrope e Inter se distribuyen localmente con sus licencias. Para actualizar el inventario en el futuro, el punto de entrada es la colección `stays` de `scripts/content.mjs`.

### Rutas

Portada, catálogo `/stay`, tres fichas `/stay/[slug]`, índice de experiencias y seis itinerarios `/experiences/[slug]`. La actividad de respiración y artesanía reúne bienestar y exploración cultural, como en el diseño exportado. El resto de la navegación comprende `/dining`, `/wellness`, `/facilities`, `/gallery`, `/about`, `/location`, `/contact`, `/availability` y `/privacy`.

### Into the Wild

La primera visita a la portada abre una escena fotográfica a pantalla completa. Dos planos enmascarados comparten la imagen del bosque y se desplazan hacia los bordes. Las capas intermedias y el fondo avanzan a velocidades distintas mientras aparece el hero, que ya existe en el HTML inicial. La secuencia superpone preparación, apertura y revelación en unos 1,9 segundos.

Explorar admite ratón, toque y teclado. Omitir o Escape terminan la introducción. `sessionStorage` recuerda la visita y se retiran los elementos gráficos al salir. Con movimiento reducido la entrada es inmediata. La experiencia funciona sin WebGL; si JavaScript está desactivado, la portada editorial sigue disponible.

### Consulta y privacidad

La portada y las fichas pasan preferencias de estancia mediante parámetros de URL. La consulta exige fechas válidas, al menos un adulto, un grupo dentro de la capacidad del alojamiento y datos de contacto válidos. El total ilustrativo multiplica las noches por la tarifa de la ficha sin añadir impuestos, servicios ni disponibilidad en vivo. El código usa los valores de fecha civiles para contar noches completas.

La revisión muestra las fechas, el grupo, el importe, los datos de contacto y el mensaje. El visitante puede editar antes de confirmar. La confirmación se simula en el navegador. No hay llamadas de red para enviar datos de formulario, reservas, pagos o correos. El idioma se conserva en almacenamiento local. Los datos personales solo permanecen en la página abierta.

### Galería

Los filtros actualizan el conjunto de imágenes disponible. El visor modal usa el conjunto filtrado para contar y recorrer fotografías. Admite flechas, deslizamientos táctiles y cierre mediante Escape. Las fichas de alojamiento reutilizan el visor.

## Despliegue en Vercel

Configura el directorio raíz en esta carpeta. `vercel.json` indica el comando `npm run build` y el directorio de salida `dist`. Establece `SITE_ORIGIN` en la URL definitiva antes de compilar para que el sitemap y las imágenes Open Graph usen el dominio correcto. Si no se define, la compilación usa el host de Vercel disponible en `VERCEL_URL`. El valor de desarrollo es `https://nativa.example`. El despliegue de la demostración debe conservar `noindex, nofollow` y las cabeceras de exclusión. El repositorio de entrega es [Ihan243/nativa-retreat](https://github.com/Ihan243/nativa-retreat), rama `main`.

## Límites conocidos

La exportación contenía enlaces de imágenes que devolvían un inicio de sesión de Google y no incluía los JPG, la carpeta de componentes ni la configuración independiente mencionados en el handoff. Se conservaron la composición, los textos y los tokens exportados. La villa del hero y el bosque de entrada son imágenes creadas para esta demostración. Las demás fotografías son sustituciones ilustrativas, incluido el volcán Arenal fotografiado por Bernd Dittrich. La capacidad máxima de la residencia privada se representa con dos camas king y dos camas de día.

El mapa es un croquis regional. Las cifras, los horarios y las condiciones del alojamiento son demostrativos. Las mediciones de laboratorio y las limitaciones de verificación están en [QA-REPORT.md](QA-REPORT.md).

