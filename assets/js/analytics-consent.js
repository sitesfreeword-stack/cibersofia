(function () {
  "use strict";
  const config = window.CIBER_SOFIA_CONFIG || {};
  const measurementId = String(config.googleAnalyticsId || "").trim();
  if (!/^G-[A-Z0-9]+$/i.test(measurementId)) return;

  const key = "ciber-sofia.analytics-consent";
  const readChoice = () => { try { return window.localStorage.getItem(key); } catch { return null; } };
  const saveChoice = (choice) => { try { window.localStorage.setItem(key, choice); } catch {} };
  const loadAnalytics = () => {
    if (window.__ciberSofiaAnalyticsLoaded) return;
    window.__ciberSofiaAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    const safePage = new URL(window.location.href);
    safePage.search = "";
    safePage.hash = "";
    let safeReferrer = "";
    try { if (document.referrer) { const referrerUrl = new URL(document.referrer); referrerUrl.search = ""; referrerUrl.hash = ""; safeReferrer = referrerUrl.href; } } catch {}
    window.gtag("config", measurementId, { page_location: safePage.href, page_path: window.location.pathname, page_referrer: safeReferrer, send_page_view: false });
    window.gtag("event", "page_view", { page_location: safePage.href, page_path: window.location.pathname, page_referrer: safeReferrer });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  };

  const banner = document.createElement("section");
  banner.className = "analytics-consent";
  banner.hidden = true;
  banner.setAttribute("aria-label", "Preferencias de analítica");
  banner.innerHTML = `<div><strong>¿Nos permites medir las visitas?</strong><p>La analítica opcional nos ayuda a entender qué páginas resultan útiles. Solo se activa si la aceptas.</p></div><div class="analytics-actions"><button type="button" class="analytics-reject">Solo esenciales</button><button type="button" class="analytics-accept">Aceptar analítica</button></div>`;
  document.body.appendChild(banner);
  const hide = () => { banner.hidden = true; document.body.classList.remove("analytics-banner-visible"); };
  const show = () => { banner.hidden = false; document.body.classList.add("analytics-banner-visible"); };
  banner.querySelector(".analytics-accept").addEventListener("click", () => { saveChoice("accepted"); hide(); loadAnalytics(); });
  banner.querySelector(".analytics-reject").addEventListener("click", () => { saveChoice("rejected"); hide(); });
  document.querySelectorAll("[data-analytics-settings]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => { saveChoice(""); show(); });
  });
  const choice = readChoice();
  if (choice === "accepted") loadAnalytics();
  else if (choice !== "rejected") show();
})();
