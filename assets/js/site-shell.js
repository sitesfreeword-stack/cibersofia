(function () {
  "use strict";
  const body = document.body;
  const base = body.dataset.base || "./";
  const current = window.location.pathname;
  const pages = [
    ["Inicio", `${base}index.html`, "home"],
    ["Servicios", `${base}servicios/index.html`, /\/servicios\//],
    ["Proyectos", `${base}index.html#proyectos`, null],
    ["Cómo funciona", `${base}index.html#como-funciona`, null],
    ["Nosotros", `${base}nosotros/index.html`, /\/nosotros\//],
    ["Preguntas", `${base}index.html#preguntas`, null],
    ["Contacto", `${base}contacto/index.html`, /\/contacto\//]
  ];
  const active = (rule) => (rule === "home" ? base === "./" : rule && rule.test(current)) ? ' aria-current="page"' : "";

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `<header class="site-header"><div class="header-inner">
      <a class="brand" href="${base}index.html" aria-label="Ciber Sofia Technology, inicio"><img class="brand-logo" src="${base}assets/images/logo-ciber-sofia.jpg" alt="" onerror="this.hidden=true"><span class="brand-mark" aria-hidden="true">CS</span><span class="brand-text">Ciber Sofia<small>Technology</small></span></a>
      <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="main-menu"><i class="bi bi-list menu-symbol" aria-hidden="true"></i></button>
      <nav class="primary-nav" id="main-menu" aria-label="Navegación principal">${pages.map(([label, href, rule]) => `<a href="${href}"${active(rule)}>${label}</a>`).join("")}<a class="nav-cta" data-whatsapp data-message="Hola, Ciber Sofia. Quisiera consultar sus servicios." href="${base}contacto/index.html">Escribirnos <i class="bi bi-whatsapp" aria-hidden="true"></i></a></nav>
    </div></header>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `<footer class="site-footer"><div class="section-wrap">
      <div class="footer-main">
        <div class="footer-brand"><a class="brand" href="${base}index.html" aria-label="Ciber Sofia Technology, inicio"><img class="brand-logo" src="${base}assets/images/logo-ciber-sofia.jpg" alt="" onerror="this.hidden=true"><span class="brand-mark" aria-hidden="true">CS</span><span class="brand-text">Ciber Sofia<small>Technology</small></span></a><p class="footer-intro">Documentos, impresión y tecnología. Escríbenos; revisamos contigo lo que necesitas y te damos el precio antes de empezar.</p></div>
        <div class="footer-column"><h2>Explora</h2><ul class="footer-links"><li><a href="${base}servicios/index.html">Servicios</a></li><li><a href="${base}index.html#proyectos">Proyectos</a></li><li><a href="${base}nosotros/index.html">Nosotros</a></li><li><a href="${base}index.html#preguntas">Preguntas frecuentes</a></li><li><a href="${base}contacto/index.html">Contacto</a></li></ul></div>
        <div class="footer-column"><h2>Contacto y privacidad</h2><ul class="footer-links"><li><a data-whatsapp data-message="Hola, Ciber Sofia. Quiero consultar un servicio." href="${base}contacto/index.html"><i class="bi bi-whatsapp" aria-hidden="true"></i> WhatsApp</a></li><li><a href="${base}politica-de-privacidad/index.html">Privacidad y datos</a></li><li><a href="${base}politica-de-privacidad/index.html#analytics-preferences">Preferencias de analítica</a></li><li><span class="footer-contact" data-location>Chiriguaná, Cesar</span></li><li><span class="footer-contact footer-hours" data-hours>Lunes a viernes: 7:00 a. m.–6:00 p. m.
Sábado: 8:00 a. m.–12:00 p. m.
Domingo: 9:00 a. m.–12:00 p. m.</span></li><li><a data-social="instagram" hidden>Instagram</a></li><li><a data-social="facebook" hidden>Facebook</a></li></ul></div>
      </div><div class="footer-bottom"><p>© <span data-year></span> Ciber Sofia Technology</p><p>Alcance y entrega se confirman antes de iniciar cada trabajo.</p></div>
    </div></footer>`;
  }

  const floatingWhatsApp = document.createElement("a");
  floatingWhatsApp.className = "whatsapp-float";
  floatingWhatsApp.dataset.whatsapp = "";
  floatingWhatsApp.dataset.service = "general_contact";
  floatingWhatsApp.dataset.buttonLocation = "floating_button";
  floatingWhatsApp.dataset.message = "Hola, Ciber Sofia. Quiero solicitar una cotización.";
  floatingWhatsApp.href = `${base}contacto/index.html`;
  floatingWhatsApp.setAttribute("aria-label", "Solicitar cotización por WhatsApp");
  floatingWhatsApp.innerHTML = '<i class="bi bi-whatsapp" aria-hidden="true"></i><span>Solicitar cotización</span>';
  body.appendChild(floatingWhatsApp);

  document.querySelectorAll("[data-year]").forEach((element) => { element.textContent = new Date().getFullYear(); });

  const revealItems = document.querySelectorAll(".catalog-card, .service-card, .portfolio-card, .review-card, .steps-grid li, .section-heading");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (revealItems.length && "IntersectionObserver" in window && !reduceMotion) {
    body.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -44px 0px", threshold: 0.08 });
    revealItems.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
      item.classList.add("motion-reveal");
      revealObserver.observe(item);
    });
  }

  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("main-menu");
  if (toggle && menu) {
    const closeMenu = () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      toggle.querySelector(".menu-symbol")?.classList.replace("bi-x-lg", "bi-list");
      body.classList.remove("menu-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      toggle.querySelector(".menu-symbol")?.classList.toggle("bi-list", !open);
      toggle.querySelector(".menu-symbol")?.classList.toggle("bi-x-lg", open);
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
          const currentUrl = new URL(window.location.href);
          currentUrl.hash = url.hash;
          history.replaceState(null, "", currentUrl);
        }
      }
    });
  });
})();
