// BioWeather's existing Doorbell website integration.
window.doorbellOptions = {
  "id": "14571",
  "appKey": "pOjlQ0TWjoEJCYADl9ngqPIj99OYtnWud0S973jqBNfKyx7oUXRgOIEG0Y8PWe8O"
};

function loadFeedbackWidget() {
  window.doorbellOptions.windowLoaded = true;
  const script = document.createElement('script');
  script.id = 'doorbellScript';
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = 'https://embed.doorbell.io/button/' + window.doorbellOptions.id + '?t=' + Date.now();
  document.head.append(script);
}

if (document.readyState === 'complete') {
  loadFeedbackWidget();
} else {
  window.addEventListener('load', loadFeedbackWidget, { once: true });
}
