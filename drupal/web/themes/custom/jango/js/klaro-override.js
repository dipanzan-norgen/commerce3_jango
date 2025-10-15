(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (window.klaro && window.klaro.defaultConfig) {
      // Clone Klaro’s config and override just the notice position
      const newConfig = Object.assign({}, window.klaro.defaultConfig, {
        consentNotice: Object.assign(
          {},
          window.klaro.defaultConfig.consentNotice || {},
          {
            position: 'bottom', // full-width banner
          }
        ),
      });

      // Reinitialize Klaro with the new config
      window.klaro.setup(newConfig);
    }
  });
})();
