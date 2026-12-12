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

El ID GA4 sigue vacío intencionalmente. Añade el ID real `G-...` en `googleAnalyticsId` cuando el administrador lo proporcione. GA4 solo se inicia después del consentimiento explícito.

## Medición de WhatsApp

Con GA4 configurado y consentimiento aceptado, los enlaces de WhatsApp generan `whatsapp_click` con `service_name`, `button_location`, `page_path`, `link_domain`, `device_category` y `campaign_context`. El contexto reportado solo admite fuentes y medios conocidos y nombres de campaña con prefijos `cs-`, `ciber-sofia-`, `campaign-` o `svc-`; no se envían `utm_term` ni `utm_content`. La ruta y el referente enviados a GA4 no incluyen parámetros ni fragmentos de URL. No se envían el teléfono del negocio, el mensaje prellenado, el contenido escrito por el visitante ni datos personales. Las UTMs permitidas se conservan durante la navegación interna en la pestaña.

Valores de servicio: `web_design`, `medical_management`, `cv_creation`, `document_transcription`, `document_management`, `rights_petitions`, `graphic_design`, `video_editing`, `excel_management`, `computer_support`, `printing` y `general_contact`.

El sitio no tenía un formulario de contacto al auditarlo, por lo que no se emite `generate_lead`. Antes de añadir uno se debe verificar el plan y la configuración de Netlify Forms, definir conservación y atención de solicitudes y actualizar la política de privacidad. No se cuentan clics de envío como leads.

En GA4, prueba `whatsapp_click` en Tiempo real y DebugView después de dar consentimiento; registra el evento como evento clave si corresponde y crea dimensiones personalizadas de alcance de evento para consultar los parámetros en informes. La importación a Google Ads queda pendiente hasta validar el evento en la propiedad real.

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
