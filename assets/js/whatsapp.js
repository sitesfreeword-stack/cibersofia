(function () {
  "use strict";
  const config = window.CIBER_SOFIA_CONFIG || {};
  const number = String(config.whatsappE164 || "").replace(/\D/g, "");
  const ready = /^\d{10,15}$/.test(number);
  const serviceBySection = {
    documentos: "medical_management", certificados: "document_management", "hojas-de-vida": "cv_creation",
    academico: "document_management", digitalizacion: "document_transcription", "documentos-profesionales": "rights_petitions",
    impresion: "printing", escaneo: "document_management", tecnologia: "web_design", presencial: "computer_support",
    videos: "video_editing", "diseno-marketing": "graphic_design", "gestion-excel": "excel_management", "soporte-tecnico": "computer_support"
  };
  const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const campaignStorageKey = "ciber-sofia.campaign-context";
  const approvedSources = new Set(["google", "facebook", "instagram", "whatsapp", "newsletter", "email", "linkedin", "tiktok", "referral"]);
  const approvedMediums = new Set(["organic", "cpc", "ppc", "paid_social", "social", "referral", "email", "messaging", "qr", "direct", "display", "affiliate"]);
  const referrerCampaignContext = () => {
    let host = "";
    try { if (document.referrer) host = new URL(document.referrer).hostname.toLowerCase(); } catch {}
    if (!host) return "source=direct&medium=direct";
    if (host === location.hostname) return "source=unattributed&medium=internal";
    if (/google\./.test(host)) return "source=google&medium=organic";
    if (/bing\./.test(host)) return "source=bing&medium=organic";
    if (/duckduckgo\./.test(host)) return "source=duckduckgo&medium=organic";
    if (/search\.yahoo\./.test(host)) return "source=yahoo&medium=organic";
    if (/instagram\./.test(host)) return "source=instagram&medium=social";
    if (/facebook\./.test(host)) return "source=facebook&medium=social";
    if (/tiktok\./.test(host)) return "source=tiktok&medium=social";
    if (/linkedin\./.test(host)) return "source=linkedin&medium=social";
    if (/t\.co|twitter\./.test(host)) return "source=twitter&medium=social";
    return "source=referral&medium=referral";
  };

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
    if (["gclid", "gbraid", "wbraid"].some((key) => incoming.has(key))) campaign.google_ads = true;
    const hasCampaignParams = campaignKeys.some((key) => incoming.has(key)) || campaign.google_ads;
    if (!hasCampaignParams && !campaign.source_context) campaign.source_context = referrerCampaignContext();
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
    const url = new URL(link.href, location.href);
    if (serviceBySection[url.hash.slice(1)]) return serviceBySection[url.hash.slice(1)];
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

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-whatsapp]");
    if (!link || !window.gtag || !/^G-[A-Z0-9]+$/i.test(String(config.googleAnalyticsId || ""))) return;
    try { if (localStorage.getItem("ciber-sofia.analytics-consent") !== "accepted") return; } catch { return; }
    const destination = new URL(link.href, location.href);
    const safeContext = [];
    const source = String(campaign.utm_source || "").toLowerCase();
    const medium = String(campaign.utm_medium || "").toLowerCase();
    if (approvedSources.has(source)) safeContext.push(`source=${source}`);
    if (approvedMediums.has(medium)) safeContext.push(`medium=${medium}`);
    const namedCampaign = String(campaign.utm_campaign || "").toLowerCase();
    if (/^(cs-|ciber-sofia-|campaign-|svc-)[a-z0-9-]{1,60}$/.test(namedCampaign)) safeContext.push(`campaign=${namedCampaign}`);
    let context = safeContext.join("&").slice(0, 180);
    if (!context && campaign.google_ads) context = "source=google&medium=cpc";
    if (!context && campaign.source_context) context = campaign.source_context;
    if (!context && Object.keys(campaign).length) context = "unclassified";
    const safePage = new URL(location.href);
    safePage.search = "";
    safePage.hash = "";
    window.gtag("event", "whatsapp_click", {
      service_name: link.dataset.service || "general_contact",
      button_location: link.dataset.buttonLocation || "contact_page",
      page_path: location.pathname,
      page_location: safePage.href,
      link_domain: destination.hostname,
      device_category: matchMedia("(max-width: 767px)").matches ? "mobile" : (matchMedia("(max-width: 1024px)").matches ? "tablet" : "desktop"),
      campaign_context: context || (Object.keys(campaign).length ? "unclassified" : "direct"),
      transport_type: "beacon"
    });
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
