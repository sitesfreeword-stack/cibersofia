(function () {
  "use strict";
  const body = document.body;
  const base = body.dataset.base || "./";
  const current = window.location.pathname;
  const pages = [
    ["Inicio", `${base}index.html`, "home"],
    ["Servicios", `${base}servicios/index.html`, /\/servicios\//],
    ["Cómo funciona", `${base}index.html#como-funciona`, null],
    ["Nosotros", `${base}nosotros/index.html`, /\/nosotros\//],
    ["Preguntas", `${base}index.html#preguntas`, null],
    ["Contacto", `${base}contacto/index.html`, /\/contacto\//]
  ];
  const active = (rule) => (rule === "home" ? base === "./" : rule && rule.test(current)) ? ' aria-current="page"' : "";

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `<header class="site-header"><div class="header-inner">
      <a class="brand" href="${base}index.html" aria-label="Ciber Sofia Technology, inicio"><span class="brand-mark" aria-hidden="true">CS</span><span class="brand-text">Ciber Sofia<small>Technology</small></span></a>
      <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="main-menu"><span class="menu-bars" aria-hidden="true"></span></button>
      <nav class="primary-nav" id="main-menu" aria-label="Navegación principal">${pages.map(([label, href, rule]) => `<a href="${href}"${active(rule)}>${label}</a>`).join("")}<a class="nav-cta" href="${base}contacto/index.html">Solicitar atención <span aria-hidden="true">↗</span></a></nav>
    </div></header>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `<footer class="site-footer"><div class="section-wrap">
      <div class="footer-main">
        <div class="footer-brand"><a class="brand" href="${base}index.html" aria-label="Ciber Sofia Technology, inicio"><span class="brand-mark" aria-hidden="true">CS</span><span class="brand-text">Ciber Sofia<small>Technology</small></span></a><p class="footer-intro">Servicios documentales y tecnológicos con atención cercana. Consulta alcance, disponibilidad y precio antes de solicitar.</p></div>
        <div class="footer-column"><h2>Explora</h2><ul class="footer-links"><li><a href="${base}servicios/index.html">Servicios</a></li><li><a href="${base}nosotros/index.html">Nosotros</a></li><li><a href="${base}index.html#preguntas">Preguntas frecuentes</a></li><li><a href="${base}contacto/index.html">Contacto</a></li></ul></div>
        <div class="footer-column"><h2>Contacto y privacidad</h2><ul class="footer-links"><li><a data-whatsapp data-message="Hola, Ciber Sofia. Quiero consultar un servicio." href="${base}contacto/index.html">WhatsApp</a></li><li><a href="${base}politica-de-privacidad/index.html">Privacidad y datos</a></li><li><span class="footer-contact" data-location>Dirección y horarios por confirmar</span></li><li><a data-social="instagram" hidden>Instagram</a></li><li><a data-social="facebook" hidden>Facebook</a></li></ul></div>
      </div><div class="footer-bottom"><p>© <span data-year></span> Ciber Sofia Technology</p><p>Alcance y entrega se confirman antes de iniciar cada trabajo.</p></div>
    </div></footer>`;
  }

  document.querySelectorAll("[data-year]").forEach((element) => { element.textContent = new Date().getFullYear(); });

  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("main-menu");
  if (toggle && menu) {
    const closeMenu = () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      body.classList.remove("menu-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.classList.toggle("is-open", open);
      body.classList.toggle("menu-open", open);
    });
    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
  }

  document.querySelectorAll('a[href*="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const url = new URL(link.href, window.location.href);
      if (url.pathname === window.location.pathname && url.hash) {
        const target = document.querySelector(url.hash);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          history.replaceState(null, "", url.hash);
        }
      }
    });
  });
})();
