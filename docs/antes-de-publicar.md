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
- [x] Eventos `whatsapp_click` preparados para todos los CTA mediante clasificación centralizada.
- [x] El evento incluye servicio, ubicación, ruta, dominio, categoría aproximada del dispositivo y contexto UTM filtrado; excluye teléfono, mensaje y contenido privado. Las URLs de página y referente enviadas a Google no llevan query ni fragmento.
- [x] UTMs permitidas se conservan en navegación interna durante la sesión.
- [ ] Incorporar el ID GA4 real (`G-...`) en `assets/js/site-config.js`; no inventar uno.
- [ ] Aceptar el banner de analítica y verificar `whatsapp_click` en Tiempo real y DebugView de GA4.
- [ ] Crear dimensiones personalizadas de evento para los parámetros y registrar `whatsapp_click` como evento clave solo después de verificarlo. Para campañas, usar fuentes/medios estándar y prefijo `cs-`, `ciber-sofia-`, `campaign-` o `svc-` en el nombre.
- [ ] Importar a Google Ads únicamente cuando corresponda y después de validar el evento real.
- [ ] No se implementa `generate_lead`: la auditoría no encontró formularios en el sitio. Antes de añadir uno, revisar el plan de Netlify, el tratamiento y retención de datos y la política.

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
- [ ] Revisar el Preview del PR en móvil y escritorio una vez que Netlify lo publique.
- [ ] Verificar imágenes, enlaces, parámetros UTM, acceso por teclado y comportamiento del consentimiento en el Preview.
- [ ] Medir LCP, INP y CLS en producción; no se afirman puntuaciones sin una medición real.
