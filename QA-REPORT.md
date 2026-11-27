# NATIVA — Informe de QA

**Fecha local:** 26 de noviembre de 2026. **Entorno:** Windows, Node.js 26.13.0, Chrome 158, compilación de producción servida en localhost. **Estado:** demostración lista para previsualizar y preparada para despliegue estático en Vercel. La publicación continúa pendiente por decisión del proyecto.

## Auditoría de la entrega Stitch

Se revisaron once pantallas HTML distintas y tres documentos Markdown. El inventario comprende portada, catálogo, ficha de alojamiento, experiencias, gastronomía, bienestar e instalaciones, galería, historia y ubicación, contacto y disponibilidad, introducción y referencia móvil. La configuración de Tailwind estaba incrustada en los HTML. Los encabezados, pies, tarjetas, especificaciones, controles y bloques editoriales repetían patrones reutilizables. La comparación SHA-256 no encontró HTML idénticos.

Los doce enlaces fotográficos únicos se repetían entre pantallas. Los originales pedían acceso a Google. Faltaban los archivos JPG, las hojas de componentes independientes y el archivo de configuración mencionado en el handoff. Se conservaron los originales HTML y se utilizaron doce recursos visuales locales. Diez son fotografías de sustitución; el bosque de apertura y la villa del hero se crearon para la demostración. El croquis de ubicación indica una región, sin señalar una dirección de hotel.

## Pruebas ejecutadas

| Área | Prueba y resultado |
| --- | --- |
| Instalación y compilación | Instalación npm completada. ESLint, TypeScript estricto y build aprobados. Se generaron 21 rutas por idioma. Tailwind emitió un aviso informativo sobre la antigüedad de la tabla Browserslist. |
| Rutas | Respuesta HTTP 200 en los 42 documentos. Se comprobó el idioma del HTML, la directiva de exclusión y la existencia de las imágenes y destinos internos enlazados. |
| Responsive | Playwright comprobó las 42 páginas a 320, 390, 768, 1024, 1280, 1440 y 1920 px. Las 294 comprobaciones pasaron sin desbordamiento horizontal del documento. También se comprobó el hero después de la intro en los siete anchos. |
| Intro | Entrada por teclado, botón Omitir, persistencia durante la sesión, retirada del diálogo, entrada con movimiento reducido y visibilidad del hero con JavaScript desactivado. |
| Navegación | Menú móvil, catálogo a ficha, ficha a consulta, cambio EN/ES, preferencia conservada al navegar y mantenimiento de los parámetros de consulta al cambiar de idioma. |
| Consulta | Se transfirieron fechas y huéspedes desde la portada. Se validaron fecha pasada, orden de salida, capacidad, nombre y correo. Se probó la precarga de las tres fichas en ambos idiomas. Se revisó una estimación, se cambiaron cuatro noches a dos y se comprobó el total de USD 920 de Forest Suite antes de la confirmación simulada. |
| Galería | Filtro de alojamiento, apertura por teclado, navegación con flecha y deslizamiento táctil simulado, actualización del contador y cierre con Escape. |
| Red y consola | El recorrido funcional terminó sin errores de consola ni excepciones de página. Playwright no registró solicitudes fuera del origen local. |
| Accesibilidad | axe-core sobre las 42 páginas, con etiquetas WCAG 2 A/AA, 2.1 AA y 2.2 AA. Cero páginas con infracciones detectadas en los estados auditados. |
| Revisión visual | Se inspeccionaron la introducción y el hero en escritorio y la composición del hero en móvil. Las capturas del recorrido quedaron en `.qa/`. |

## Lighthouse móvil

Lighthouse 13.6.0, Chrome headless, configuración móvil predeterminada y servidor local con compresión HTTP. Una navegación por ruta en la medición final. Los JSON completos están en `.qa/final-*.json`.

| Página | Performance | Accessibility | Best Practices | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portada con intro | 96 | 100 | 100 | 2,19 s | 0,0022 |
| Consulta de disponibilidad | 100 | 100 | 100 | 0,76 s | 0,0001 |
| Galería | 99 | 100 | 100 | 2,18 s | 0,0000 |
| Forest Suite | 97 | 100 | 100 | 1,77 s | 0,0000 |

Las cuatro rutas medidas alcanzaron los objetivos solicitados. Estas cifras corresponden al laboratorio local y pueden variar con el dispositivo, la red y el alojamiento definitivo.

## Problemas encontrados y correcciones

- Los enlaces relativos apuntaban a una estructura ausente. El generador los traduce a rutas reales y el visor abre archivos locales.
- La barra de portada carecía de nombres de campos y las fichas reutilizaban un único destino. Ahora se pasan los parámetros de estancia y cada ficha selecciona su propio alojamiento.
- El exportado usaba fechas fijas, un teléfono con formato real y una promesa de respuesta del concierge. Se sustituyeron por fechas elegibles, un contacto demostrativo y confirmación local.
- Faltaban traducciones de etiquetas, opciones, textos alternativos y metadatos. Se generaron documentos completos para cada idioma a partir del diccionario y de los textos de Stitch.
- El rendimiento inicial de la portada quedó por debajo del objetivo. Se introdujeron imágenes responsivas, recortes AVIF para móvil, fuentes WOFF2 locales y compresión del servidor de prueba.
- Los filtros de galería heredaban un rol de pestañas incompatible con sus botones. Se corrigió la semántica de grupo y se repitió axe.
- La prueba de deslizamiento detectó un manejador táctil dependiente del entorno. Se registraron listeners explícitos y se comprobó el cambio del contador.
- Las transiciones entre documentos del navegador podían emitir un error de consola durante una navegación rápida. Se sustituyeron por una entrada CSS breve que respeta el movimiento reducido.

## Reproducción y alcance

Ejecuta `npm ci`, `npm run build` y `npm run preview`. En otro terminal ejecuta `npm run lint`, `npm run typecheck`, `npm run qa` y `node scripts/accessibility.mjs`. Para repetir Lighthouse, configura `CHROME_PATH` y utiliza:

```sh
npx lighthouse http://127.0.0.1:4173/ --only-categories=performance,accessibility,best-practices --chrome-flags="--headless --disable-gpu" --output=json --output-path=.qa/repeat-home.json
```

**Pendiente antes de publicar:** definir el dominio definitivo en `SITE_ORIGIN` y verificar el despliegue en ese dominio. Los dispositivos físicos iOS/Android, Safari, Firefox, lectores de pantalla y métricas de usuarios reales quedan fuera de la evidencia obtenida. Las auditorías automáticas no constituyen una certificación integral de accesibilidad. Los servicios de reservas, cobros, correo, administración y base de datos quedan fuera del alcance solicitado.

