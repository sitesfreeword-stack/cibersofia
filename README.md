# Ciber Sofia Technology — sitio web

Sitio estático adaptable con metadatos SEO por página, Bootstrap 6 Alpha 2 y Bootstrap Icons locales. Incluye referencia a opiniones públicas de Google y una integración opcional de GA4 con consentimiento previo.

## Instalar y compilar

```sh
npm install
npm run build
```

El sitio listo para publicar queda en `dist/`. El proceso no copia `node_modules/`, las piezas promocionales antiguas del catálogo ni los archivos originales de alta resolución.

## Configuración SEO y analítica

Edita `assets/js/site-config.js` antes de compilar:

- `siteUrl`: URL HTTPS pública final. Si queda vacía, la compilación no inventa canonicals ni sitemap. Al configurarla se generan canonicals, URL de Open Graph, `sitemap.xml`, la referencia a ese sitemap en `robots.txt` y `Organization` JSON-LD.
- `googleSiteVerification`: token de Search Console si verificas el sitio con meta tag. También puedes verificar el dominio mediante DNS.
- `googleAnalyticsId`: identificador GA4 `G-...`. La etiqueta no se carga hasta que cada visitante acepte la analítica opcional.
- `googleBusinessProfileUrl`: enlace al perfil de Google que se usa en la referencia a opiniones.

Después de publicar un dominio verificado, envía `https://TU-DOMINIO/sitemap.xml` en Search Console e inspecciona Inicio y Servicios. El envío de un sitemap facilita el descubrimiento, pero no garantiza indexación ni posiciones.

La puntuación y el recuento visibles de Google reflejan la captura recibida el 10 de diciembre de 2026. Se muestra un comentario completo de esa captura y un enlace al perfil. No se añade marcado de estrellas autorreferido.

## Estructura

- `index.html`, `servicios/`, `nosotros/`, `contacto/`, `politica-de-privacidad/`: páginas.
- `assets/css/`: diseño y estilos propios.
- `assets/vendor/`: Bootstrap y Bootstrap Icons locales.
- `assets/images/logo-ciber-sofia.jpg`: logo oficial optimizado.
- `assets/js/site-config.js`: datos públicos del negocio, verificación y analítica.

WhatsApp del negocio: `321 588 6925`. Dirección, horarios, teléfono para llamadas y redes aún deben confirmarse. Los certificados los expide la entidad competente; los documentos legales requieren revisión del cliente o su abogado.

El sitio no incluye formularios, pagos, cuentas ni carga de archivos. Completa la política de privacidad antes de publicar.
