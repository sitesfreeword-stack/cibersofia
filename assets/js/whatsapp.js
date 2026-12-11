(function () {
  "use strict";
  const config = window.CIBER_SOFIA_CONFIG || {};
  const number = String(config.whatsappE164 || "").replace(/\D/g, "");
  const ready = /^\d{10,15}$/.test(number);

  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const message = link.getAttribute("data-message") || "Hola, Ciber Sofia. Quiero consultar un servicio.";
    if (ready) {
      link.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
      link.removeAttribute("title");
      link.classList.remove("is-unconfigured");
      return;
    }

    link.removeAttribute("href");
    link.removeAttribute("target");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("title", "Configura el número oficial de WhatsApp en assets/js/site-config.js");
    link.classList.add("is-unconfigured");
    link.addEventListener("click", (event) => event.preventDefault());
  });

  document.querySelectorAll("[data-location]").forEach((element) => {
    if (config.location?.address) element.textContent = config.location.address;
  });

  document.querySelectorAll("[data-hours]").forEach((element) => {
    if (config.location?.hours) element.textContent = config.location.hours;
  });

  document.querySelectorAll("[data-map]").forEach((link) => {
    if (config.location?.mapsUrl) {
      link.href = config.location.mapsUrl;
      link.hidden = false;
    }
  });

  document.querySelectorAll("[data-phone]").forEach((link) => {
    if (config.phoneE164) {
      link.href = `tel:${config.phoneE164}`;
      link.textContent = config.phoneE164;
      link.hidden = false;
    }
  });

  document.querySelectorAll("[data-social]").forEach((link) => {
    const value = config.social?.[link.dataset.social];
    if (value) {
      link.href = value;
      link.hidden = false;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });

  document.querySelectorAll("[data-contact-pending]").forEach((element) => {
    element.classList.toggle("is-visible", !ready);
  });
})();
