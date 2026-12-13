(function () {
  "use strict";
  const config = window.CIBER_SOFIA_CONFIG || {};
  const number = String(config.whatsappE164 || "").replace(/\D/g, "");
  const ready = /^\d{10,15}$/.test(number);
  const serviceBySection = {
    documentos: "medical_management", certificados: "certificate_guidance", "hojas-de-vida": "cv_creation",
    academico: "document_formatting", digitalizacion: "document_transcription", "documentos-profesionales": "legal_document_formatting",
    impresion: "printing", escaneo: "document_scanning", tecnologia: "web_development", presencial: "computer_support",
    videos: "video_editing", "diseno-marketing": "graphic_design", "gestion-excel": "excel_management", "soporte-tecnico": "computer_support"
  };
  const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const campaignStorageKey = "ciber-sofia.campaign-context";
  const safeCampaignValue = (value) => {
    const trimmed = String(value || "").trim().slice(0, 80);
    if (!trimmed || /@|\b\+?\d[\d\s().-]{6,}\d\b/.test(trimmed)) return "";
    return trimmed;
  };
  let campaign = {};
  try {
    campaign = JSON.parse(sessionStorage.getItem(campaignStorageKey) || "{}");
    const incoming = new URLSearchParams(location.search);
    for (const key of campaignKeys) {
      const value = safeCampaignValue(incoming.get(key));
      if (value) campaign[key] = value;
    }
    sessionStorage.setItem(campaignStorageKey, JSON.stringify(campaign));
  } catch { campaign = {}; }

  document.querySelectorAll("a[href]").forEach((link) => {
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || link.hasAttribute("data-no-utm")) return;
    for (const key of campaignKeys) {
      if (!url.searchParams.has(key) && campaign[key]) url.searchParams.set(key, campaign[key]);
    }
    link.href = url.href;
  });

  const inferService = (link) => {
    if (link.dataset.service) return link.dataset.service;
    const section = link.closest(".service-detail");
    if (section && serviceBySection[section.id]) return serviceBySection[section.id];
    if (link.closest(".portfolio-card")) return "website_portfolio";
    return "general_contact";
  };
  const inferLocation = (link) => {
    if (link.dataset.buttonLocation) return link.dataset.buttonLocation;
    if (link.matches(".nav-cta")) return "header";
    if (link.closest(".hero-actions")) return "hero";
    if (link.closest(".footer-main")) return "footer";
    if (link.closest(".contact-card") || location.pathname.includes("/contacto/")) return "contact_page";
    if (link.closest(".service-card, .catalog-card, .category-panel, .service-detail")) return "service_card";
    if (link.closest(".whatsapp-float")) return "floating_button";
    if (link.closest(".cta-card, .portfolio-cta")) return "service_card";
    return "contact_page";
  };

  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const message = link.getAttribute("data-message") || "Hola, Ciber Sofia. Quiero consultar un servicio.";
    if (ready) {
      link.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
      link.removeAttribute("title");
      link.classList.remove("is-unconfigured");
      link.dataset.service = inferService(link);
      link.dataset.buttonLocation = inferLocation(link);
      return;
    }
    link.removeAttribute("href");
    link.removeAttribute("target");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("title", "Configura el número oficial de WhatsApp en assets/js/site-config.js");
    link.classList.add("is-unconfigured");
    link.addEventListener("click", (event) => event.preventDefault());
  });

  const analyticsAllowed = () => {
    if (typeof window.CIBER_SOFIA_ANALYTICS_ENABLED === "boolean") return window.CIBER_SOFIA_ANALYTICS_ENABLED;
    try { return localStorage.getItem("ciber-sofia.analytics-consent") !== "rejected"; }
    catch { return true; }
  };
  const pushEvent = (name, link, serviceName) => {
    if (!analyticsAllowed()) return;
    window.dataLayer = window.dataLayer || [];
    const destination = new URL(link.href, location.href);
    // Only send the destination host; WhatsApp's path contains the business number and its query contains the message.
    window.dataLayer.push({
      event: name,
      service_name: serviceName,
      button_location: inferLocation(link),
      page_path: location.pathname,
      link_url: `${destination.origin}/`
    });
  };

  document.addEventListener("click", (event) => {
    const whatsapp = event.target.closest("a[data-whatsapp]");
    if (whatsapp) {
      pushEvent("whatsapp_click", whatsapp, inferService(whatsapp));
      return;
    }
    const externalLink = event.target.closest("a[href]");
    if (!externalLink || externalLink.hasAttribute("data-no-analytics")) return;
    const destination = new URL(externalLink.href, location.href);
    if (!/^https?:$/.test(destination.protocol) || destination.origin === location.origin) return;
    pushEvent("external_link_click", externalLink, "external_link");
  });

  document.querySelectorAll("[data-location]").forEach((element) => {
    if (config.location?.address) element.textContent = config.location.address;
  });
  document.querySelectorAll("[data-hours]").forEach((element) => {
    if (config.location?.hours) element.textContent = config.location.hours;
  });
  document.querySelectorAll("[data-map]").forEach((link) => {
    if (config.location?.mapsUrl) { link.href = config.location.mapsUrl; link.hidden = false; }
  });
  document.querySelectorAll("[data-phone]").forEach((link) => {
    if (config.phoneE164) { link.href = `tel:${config.phoneE164}`; link.textContent = config.phoneE164; link.hidden = false; }
  });
  document.querySelectorAll("[data-social]").forEach((link) => {
    const value = config.social?.[link.dataset.social];
    if (value) { link.href = value; link.hidden = false; link.target = "_blank"; link.rel = "noopener noreferrer"; }
  });
  document.querySelectorAll("[data-contact-pending]").forEach((element) => {
    element.classList.toggle("is-visible", !ready);
  });
})();
