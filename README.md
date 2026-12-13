# Ciber Sofia Technology

Sitio institucional estático en HTML, CSS y JavaScript. La identidad gráfica usa el logo y las piezas del catálogo del negocio; Bootstrap y Bootstrap Icons se sirven localmente.

## Desarrollo y publicación

```sh
npm install
npm run build
```

El sitio compilado queda en `dist/`. `netlify.toml` configura `npm run build` y `dist` como publicación principal. `vercel.json` conserva `dist` como salida del respaldo de Vercel. Netlify Web Analytics se administra desde el panel del sitio y no se reemplaza por un script de terceros.

## Datos públicos

Edita `assets/js/site-config.js` para actualizar los datos oficiales. La URL pública confirmada es `https://cibersofia.netlify.app/`; el generador produce canonical, sitemap, metadatos de compartir y `Organization` JSON-LD con el nombre, teléfono y ubicación municipal confirmados. No se incluye `LocalBusiness` porque no se dispone de una dirección postal completa.

El build añade el snippet actualizado del contenedor GTM `GTM-MH6QWQSW` a todas las páginas compiladas: script dentro de `<head>` y `noscript` inmediatamente después de `<body>`. El ID oficial GA4 `G-C65T1Z2ZQQ` debe configurarse como una Google tag dentro del contenedor GTM, con activador `Initialization - All Pages`. No instales el fragmento otra vez manualmente ni cargues `gtag.js` de forma directa.

## Medición de WhatsApp

Con analítica habilitada, los clics de WhatsApp generan un evento nativo de `dataLayer` llamado `whatsapp_click` con `service_name`, `button_location`, `page_path` y `link_url`. Para evitar filtrar el número de destino y el mensaje prellenado, `link_url` contiene solamente el origen, por ejemplo `https://wa.me/`. Los demás enlaces HTTP(S) salientes generan `external_link_click` con los mismos cuatro campos y `link_url` limitado al origen. Los eventos no bloquean ni esperan a que GTM responda; los enlaces conservan su navegación normal.

La carga GTM inicial usa Consent Mode con `analytics_storage` en `granted` salvo que exista una desactivación guardada; `ad_storage`, `ad_user_data` y `ad_personalization` permanecen denegados. El visitante puede desactivar o reactivar analítica desde el enlace de preferencias en el pie de página. Netlify Analytics permanece independiente.

Valores de servicio incluyen `web_development`, `medical_management`, `certificate_guidance`, `cv_creation`, `document_formatting`, `document_transcription`, `legal_document_formatting`, `document_scanning`, `graphic_design`, `video_editing`, `excel_management`, `computer_support`, `printing`, `website_portfolio` y `general_contact`.

El sitio no tenía un formulario de contacto al auditarlo, por lo que no se emite `generate_lead`. Antes de añadir uno se debe verificar el plan y la configuración de Netlify Forms, definir conservación y atención de solicitudes y actualizar la política de privacidad. No se cuentan clics de envío como leads.

Consulta `docs/gtm-ga4.md` para configurar la Google tag, los activadores y la etiqueta GA4 Event en GTM, probar con Tag Assistant, GA4 Tiempo real y DebugView, y considerar luego `whatsapp_click` como evento clave para campañas de Google Ads.

## SEO y contenido

- Metadatos, títulos y descripciones específicos por página.
- Canonicals absolutos, Open Graph, `robots.txt` y `sitemap.xml` generados para la URL configurada.
- Perfil de Google enlazado y referencia a opiniones visible; no se añade marcado de estrellas autorreferido.
- El dato de 4,5/22 opiniones representa la captura compartida el 10 de diciembre de 2026 y debe actualizarse cuando cambie.
- El portafolio enlaza siete sitios publicados compartidos por el negocio.

El posicionamiento y el tiempo de indexación dependen de Google y no se garantizan. Verifica la propiedad del sitio y envía el sitemap desde Search Console.

## Estructura

- `index.html`, `servicios/`, `nosotros/`, `contacto/`, `politica-de-privacidad/`: páginas públicas.
- `assets/css/`, `assets/js/`, `assets/images/`, `assets/vendor/`: estilos, comportamiento y recursos locales.
- `scripts/build.mjs`: compilación y creación de metadatos SEO derivados del dominio.
- `docs/antes-de-publicar.md`: configuración pendiente y lista de verificación.
