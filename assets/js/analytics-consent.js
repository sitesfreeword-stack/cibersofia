(function () {
  "use strict";
  const key = "ciber-sofia.analytics-consent";
  const readChoice = () => { try { return window.localStorage.getItem(key); } catch { return null; } };
  const saveChoice = (choice) => { try { window.localStorage.setItem(key, choice); } catch {} };
  let analyticsEnabled = readChoice() !== "rejected";
  window.CIBER_SOFIA_ANALYTICS_ENABLED = analyticsEnabled;
  const setAnalyticsConsent = (enabled) => {
    analyticsEnabled = enabled;
    window.CIBER_SOFIA_ANALYTICS_ENABLED = enabled;
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: enabled ? "granted" : "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
    }
  };

  document.querySelectorAll("[data-analytics-settings]").forEach((button) => {
    button.hidden = false;
    const renderButton = () => {
      button.textContent = analyticsEnabled ? "Desactivar analítica" : "Activar analítica";
      button.setAttribute("aria-pressed", String(analyticsEnabled));
    };
    renderButton();
    button.addEventListener("click", () => {
      const enabled = !analyticsEnabled;
      saveChoice(enabled ? "accepted" : "rejected");
      setAnalyticsConsent(enabled);
      renderButton();
    });
  });
  if (!analyticsEnabled) setAnalyticsConsent(false);
})();
