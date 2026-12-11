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
    window.gtag("config", measurementId);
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
  const hide = () => { banner.hidden = true; };
  banner.querySelector(".analytics-accept").addEventListener("click", () => { saveChoice("accepted"); hide(); loadAnalytics(); });
  banner.querySelector(".analytics-reject").addEventListener("click", () => { saveChoice("rejected"); hide(); });
  document.querySelectorAll("[data-analytics-settings]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => { saveChoice(""); banner.hidden = false; });
  });
  const choice = readChoice();
  if (choice === "accepted") loadAnalytics();
  else if (choice !== "rejected") banner.hidden = false;
})();
