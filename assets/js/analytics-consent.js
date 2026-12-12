(function () {
  "use strict";
  const config = window.CIBER_SOFIA_CONFIG || {};
  const key = "ciber-sofia.analytics-consent";
  const readChoice = () => { try { return window.localStorage.getItem(key); } catch { return null; } };
  const saveChoice = (choice) => { try { window.localStorage.setItem(key, choice); } catch {} };
  const setAnalyticsConsent = (choice) => {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: choice === "accepted" ? "granted" : "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
    }
  };

  const banner = document.createElement("section");
  banner.className = "analytics-consent";
  banner.hidden = true;
  banner.setAttribute("aria-label", "Preferencias de analítica");
  banner.innerHTML = `<div><strong>¿Nos permites medir las visitas?</strong><p>La analítica opcional nos ayuda a entender qué páginas resultan útiles. Solo se activa si la aceptas.</p></div><div class="analytics-actions"><button type="button" class="analytics-reject">Solo esenciales</button><button type="button" class="analytics-accept">Aceptar analítica</button></div>`;
  document.body.appendChild(banner);
  const hide = () => { banner.hidden = true; document.body.classList.remove("analytics-banner-visible"); };
  const show = () => { banner.hidden = false; document.body.classList.add("analytics-banner-visible"); };
  banner.querySelector(".analytics-accept").addEventListener("click", () => { saveChoice("accepted"); hide(); setAnalyticsConsent("accepted"); });
  banner.querySelector(".analytics-reject").addEventListener("click", () => { saveChoice("rejected"); hide(); setAnalyticsConsent("rejected"); });
  document.querySelectorAll("[data-analytics-settings]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => { saveChoice(""); show(); });
  });
  const choice = readChoice();
  if (choice === "accepted") setAnalyticsConsent("accepted");
  else if (choice !== "rejected") show();
})();
