(function (Drupal) {
    //attach once
    // onclick vs listener - more efficient
  Drupal.behaviors.klaroConsentButtons = {
    attach: function (context, settings) {
      if (context !== document) return;

      console.log("[klaroConsentButtons] Behavior attached.");

      function attachButtonListeners() {
        // Accept button
        document.querySelectorAll('.cm-btn.cm-btn-success').forEach(function(button) {
            //check if function is defined - gtag function
          if (!button.dataset.listenerAttached) {
            button.addEventListener('click', function() {
              console.log("[klaroConsentButtons] Accept clicked.");
              gtag('consent', 'update', {
                'ad_storage': 'granted',
                'ad_user_data': 'granted',
                'ad_personalization': 'granted',
                'analytics_storage': 'granted'
              });
            });
            button.dataset.listenerAttached = true;
          }
        });

        // Decline button
        document.querySelectorAll('.cm-btn.cm-btn-danger.cn-decline').forEach(function(button) {
          if (!button.dataset.listenerAttached) {
            button.addEventListener('click', function() {
              console.log("[klaroConsentButtons] Decline clicked.");
              gtag('consent', 'update', {
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'analytics_storage': 'denied'
              });
            });
            button.dataset.listenerAttached = true;
          }
        });
      }

      // Initial attempt
      attachButtonListeners();

      // Observe DOM changes for dynamically added buttons
      var observer = new MutationObserver(function(mutations) {
        attachButtonListeners();
      });

      observer.observe(document.body, { childList: true, subtree: true });
    }
  };
})(Drupal);
