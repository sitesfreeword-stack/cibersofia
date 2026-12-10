# Ciber Sofia Technology — sitio web

Sitio estático, ligero y sin dependencias externas. Se puede alojar en GitHub Pages o en cualquier hosting de archivos estáticos.

## Estructura

```text
ciber-sofia-web/
├── index.html
├── servicios/
│   └── index.html
├── nosotros/
│   └── index.html
├── contacto/
│   └── index.html
├── politica-de-privacidad/
│   └── index.html
├── assets/
│   ├── css/
│   │   ├── tokens.css
│   │   └── site.css
│   ├── icons/
│   │   └── favicon.svg
│   ├── images/
│   └── js/
│       ├── site-config.js
│       ├── site-shell.js
│       └── whatsapp.js
├── docs/
│   └── antes-de-publicar.md
├── .nojekyll
└── robots.txt
```

## Abrir localmente

Abre `index.html` en un navegador. No requiere instalación ni compilación. Los enlaces entre páginas usan rutas relativas para funcionar tanto localmente como en un subdirectorio de GitHub Pages.

## Configuración antes de publicar

Edita `assets/js/site-config.js` y agrega solo datos verificados:

- `whatsappE164`: número oficial con indicativo de país, solo dígitos (Colombia: 57 seguido del número).
- `phoneE164`: teléfono público, si aplica.
- `location.address`, `location.hours`, `location.mapsUrl`: dirección, horario y enlace de mapas.
- `social`: URLs oficiales de las redes del negocio.
- `siteUrl`: dominio final para preparar canonical, sitemap y metadatos sociales.

Los botones de WhatsApp permanecen desactivados mientras no haya un número válido. Así no se envía a visitantes a un contacto inventado.

## Escalar el sitio

- Mantén el sistema visual en `assets/css/tokens.css` y `assets/css/site.css`.
- Reutiliza navegación y pie de página desde `assets/js/site-shell.js`.
- Los mensajes prellenados se mantienen junto a cada botón `data-whatsapp` para facilitar su edición por servicio.
- Añade páginas individuales bajo `servicios/<slug>/` cuando tengan contenido y condiciones suficientes.
- Usa `assets/images/` para fotos reales aprobadas y comprímelas antes de publicarlas.
- No incorpores formularios, pagos, cuentas ni carga de documentos sin definir almacenamiento, controles de acceso y avisos de privacidad.

## Estado del MVP

Incluye Inicio, catálogo de servicios, Nosotros, Contacto y una página inicial de privacidad. No contiene backend, analytics, formularios ni subida de archivos. Consulta `docs/antes-de-publicar.md` para los datos que faltan confirmar.
