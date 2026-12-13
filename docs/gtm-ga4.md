# Integración de Google Tag Manager y GA4

## Estado en el código

- ID del contenedor: `GTM-MH6QWQSW`.
- ID de medición GA4: `G-C65T1Z2ZQQ`.
- `scripts/build.mjs` agrega el snippet web actualizado de Google para el contenedor GTM al HTML de salida. El estado inicial de consentimiento se encola primero; luego se carga `https://www.googletagmanager.com/gtm.js?id=GTM-MH6QWQSW` y se ejecuta `gtag('js', new Date())`. El bloque `noscript` queda inmediatamente después de la apertura de `<body>`. El build falla si encuentra otra carga GTM en la página, para evitar duplicados.
- No se instala `gtag.js` directamente. La medición GA4 debe configurarse dentro de GTM con el ID indicado.
- Netlify Web Analytics no se modifica.
- Consent Mode inicia `analytics_storage` concedido salvo que exista una desactivación guardada en ese navegador. `ad_storage`, `ad_user_data` y `ad_personalization` permanecen denegados.
- La analítica y los eventos personalizados se activan al entrar sin un banner de aceptación. La persona puede desactivarlos o volverlos a activar en **Privacidad y datos > Preferencias de analítica**; la elección se conserva en ese navegador.
- Los eventos se guardan en la capa de datos y no bloquean los enlaces. Las etiquetas GA4 deben respetar el consentimiento integrado de `analytics_storage`.

El fragmento que muestra Google con `gtm.js?id=GTM-MH6QWQSW` y `gtag('js', new Date())` sí corresponde a la forma actualizada de inicializar la etiqueta de Google. Ya quedó incorporado en la rama y reemplaza el cargador GTM de versión anterior. **No pegues ese bloque adicionalmente** en cada página ni en Netlify: duplicaría la carga del contenedor. El ID `G-C65T1Z2ZQQ` sigue configurándose dentro de GTM como destino Google tag, no en la URL del script.

## Configuración manual en Google Tag Manager

1. Entra en el contenedor `GTM-MH6QWQSW` y elige **Tags > New**.
2. Selecciona el tipo **Google tag** e introduce `G-C65T1Z2ZQQ` como Tag ID.
3. Asígnale el activador **Initialization - All Pages**. Mantén activo el consentimiento integrado `analytics_storage`; el sitio lo establece al cargar y lo actualiza desde las preferencias de privacidad.
4. Crea cuatro variables de tipo **Data Layer Variable** (versión 2), con los nombres exactos `service_name`, `button_location`, `page_path` y `link_url`.
5. Crea un activador de tipo **Custom Event** cuyo nombre sea exactamente `whatsapp_click`.
6. Crea una etiqueta **Google Analytics: GA4 Event**. Selecciona la Google tag anterior, usa `whatsapp_click` como nombre del evento y mapea los cuatro parámetros a las variables de capa de datos correspondientes.
7. Para registrar enlaces salientes aparte, crea un activador Custom Event `external_link_click` y una GA4 Event tag del mismo nombre, con los mismos parámetros. El código solo emite este evento para enlaces HTTP(S) externos.
8. En la medición mejorada de GA4, desactiva **Outbound clicks** si esa función no permite excluir los enlaces de WhatsApp. El destino real de WhatsApp lleva número y texto prellenado; el evento propio solo expone el origen `https://wa.me/`.
9. Usa **Preview** y valida antes de enviar la versión con **Submit / Publish**. No se crea `generate_lead`: actualmente no hay formulario. Si se añade uno, emite ese evento únicamente tras recibir confirmación real de envío correcto, sin incluir campos del formulario.

## Pruebas con Tag Assistant y GA4

1. En GTM, abre **Preview**, pega `https://cibersofia.netlify.app/` y conecta Tag Assistant.
2. Revisa las rutas Inicio, Servicios, Nosotros, Contacto y Privacidad. En cada HTML publicado debe aparecer una sola instancia del contenedor; Tag Assistant debe reconocer `GTM-MH6QWQSW`.
3. En una sesión limpia, comprueba que `analytics_storage` aparece como `granted` desde la carga inicial. Los consentimientos publicitarios deben seguir en `denied`.
4. Sin pulsar aceptación, pulsa CTAs de WhatsApp en portada, navegación, catálogo, detalle de servicio, botón flotante y pie de página. Tag Assistant debe mostrar `whatsapp_click` con `service_name`, `button_location`, `page_path` y `link_url`. `link_url` debe ser `https://wa.me/`, sin número ni parámetro `text`.
5. Pulsa un enlace de proyecto externo. Debe aparecer `external_link_click` con los mismos cuatro parámetros y el origen externo como `link_url`.
6. En la sección **Variables** del evento en Tag Assistant, confirma que los valores de servicio y ubicación distinguen el CTA pulsado. El enlace de WhatsApp debe abrir sin esperar respuesta de Google.
7. En GA4, abre **Admin > DebugView** y **Reports > Realtime**. Comprueba `whatsapp_click` al pulsar WhatsApp y, si se configuró su etiqueta, `external_link_click` al pulsar un enlace externo. La llegada a Realtime puede tardar unos minutos.
8. Para revisar los parámetros en informes, regístralos como dimensiones personalizadas de ámbito **Event** en GA4. Los eventos se pueden marcar como eventos clave después de confirmar que llegan con valores correctos. Vincularlos con Google Ads e importarlos es un paso manual posterior.
9. En **Privacidad y datos**, pulsa **Desactivar analítica** y confirma que el estado pasa a `denied` y que no salen eventos GA4; los enlaces deben seguir funcionando. Pulsa **Activar analítica** y confirma que vuelve a `granted`.

## Límites de verificación

El build y el código pueden validarse localmente. La comprobación en Tag Assistant, DebugView y Realtime depende del contenedor publicado, permisos de Google y una sesión real de navegador; se debe completar después de publicar la versión del contenedor. No se afirma que los eventos ya hayan aparecido en la propiedad hasta efectuar esas pruebas.
