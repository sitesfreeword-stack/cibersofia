# Revisión de preparación para publicación

## Hosting y ramas

- [x] El proyecto compila como sitio estático en `dist/`.
- [x] `netlify.toml` configura el comando y carpeta para Netlify.
- [x] Se conserva `vercel.json` como salida alternativa de Vercel.
- [x] Netlify Web Analytics permanece gestionado por su panel; no se duplicó con un tag.
- [ ] Confirmar que Netlify tenga activada la detección de formularios solo si se decide implementar un formulario en el futuro.
- [ ] Habilitar Deploy Previews en Netlify para revisar la rama y el PR antes de fusionar.

## SEO y Google

- [x] URL pública configurada: `https://cibersofia.netlify.app/`.
- [x] El build genera canonical, sitemap, metadatos sociales y JSON-LD `Organization` con los datos verificados.
- [x] `robots.txt` permite rastreo y el build añade la URL del sitemap.
- [ ] Verificar la propiedad de `cibersofia.netlify.app` en Search Console y enviar `/sitemap.xml`.
- [ ] Añadir el token HTML a `googleSiteVerification` si se escoge esa forma de verificación.
- [ ] El dato de Google (4,5/5 y 22 opiniones) refleja la captura del 10 de diciembre de 2026. Actualizarlo al verificar el perfil nuevamente.
- [ ] El contenido puede enfocarse naturalmente en diseño web, gestiones administrativas, autorizaciones EPS, hojas de vida, transcripciones, derechos de petición, Excel, diseño gráfico, impresión y soporte en Chiriguaná.

## Medición

- [x] Netlify Analytics se conserva sin cambios en su panel.
- [x] GTM `GTM-MH6QWQSW` se inyecta una sola vez en cada página HTML de `dist/`: script en `<head>` y bloque `noscript` tras abrir `<body>`.
- [x] Consent Mode concede `analytics_storage` desde la primera carga salvo que exista desactivación guardada; los consentimientos publicitarios permanecen denegados. El visitante puede desactivar/reactivar analítica en la página de privacidad.
- [x] El código produce `whatsapp_click` y `external_link_click` en `dataLayer` con `service_name`, `button_location`, `page_path` y `link_url` sanitizado al origen. El WhatsApp conserva navegación inmediata y el payload no expone el número ni el texto de mensaje.
- [x] Se comprobó que no hay código `gtag.js` independiente ni ID de contenedor duplicado.
- [x] No se emite `generate_lead`: no hay formularios en el sitio. Emitirlo requiere conectarlo a la confirmación real de éxito de un formulario, nunca al clic del botón.
- [ ] En GTM, crear Google tag con `G-C65T1Z2ZQQ`, activador `Initialization - All Pages` y consentimiento integrado de `analytics_storage`.
- [ ] En GTM, crear variables de capa de datos para `service_name`, `button_location`, `page_path` y `link_url`.
- [ ] Crear activador de evento personalizado `whatsapp_click` y etiqueta GA4 Event que envíe el evento con esos cuatro parámetros; publicar la versión del contenedor.
- [ ] Configurar también `external_link_click` con etiqueta GA4 Event si se requiere su informe separado.
- [ ] Apagar el clic saliente automático de Enhanced Measurement de GA4 si no puede excluirse WhatsApp: el URL original lleva el número y el texto prellenado. La capa de datos propia solo transmite el origen del enlace.
- [ ] Abrir Preview de GTM / Tag Assistant en cada ruta; comprobar que `analytics_storage` inicia en `granted`, luego pulsar CTA WhatsApp y un enlace de portafolio. Revisar nombre y cuatro campos en la vista de datos.
- [ ] Confirmar `whatsapp_click` y `external_link_click` en GA4 DebugView y Tiempo real. Desactivar analítica desde Privacidad y confirmar que no se envían eventos GA4; reactivarla y volver a comprobar.
- [ ] Registrar `whatsapp_click` como evento clave y enlazar/importar Google Ads solo después de verificar datos en la propiedad real.

## Datos del negocio y operación

- [x] WhatsApp oficial: `321 588 6925`.
- [x] Ubicación confirmada: Chiriguaná, Cesar. No hay calle, dirección postal completa ni URL de mapa confirmadas.
- [x] Horario confirmado: lunes a viernes 7:00 a. m.–6:00 p. m.; sábado 8:00 a. m.–12:00 p. m.; domingo 9:00 a. m.–12:00 p. m.
- [ ] Confirmar si los precios de impresión de referencia que figuran en el catálogo siguen vigentes.
- [ ] Completar en la política la identidad legal del responsable, finalidades y prácticas de conservación.
- [ ] Agregar únicamente URLs oficiales confirmadas de redes sociales.

## Verificaciones técnicas

- [x] Build de salida estática ejecutado localmente.
- [x] Sintaxis JavaScript revisada con `node --check`.
- [ ] La verificación en Tag Assistant, GA4 DebugView y Tiempo real requiere acceso al contenedor y la propiedad Google; no se marca como completada hasta probar el sitio publicado con esas herramientas.
- [ ] Revisar el Preview del PR en móvil y escritorio una vez que Netlify lo publique.
- [ ] Verificar imágenes, enlaces, parámetros UTM, acceso por teclado y comportamiento del consentimiento en el Preview.
- [ ] Medir LCP, INP y CLS en producción; no se afirman puntuaciones sin una medición real.
