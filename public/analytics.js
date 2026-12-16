(function () {
  var GA_MEASUREMENT_ID = "G-TD5TCKBWRE";
  var CLARITY_PROJECT_ID = "zme89vprhy";

  // GA4: inject gtag.js async after this deferred file runs (not render-blocking).
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  window.gtag = gtag;
  var gaScript = document.createElement("script");
  gaScript.async = true;
  gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
  document.head.appendChild(gaScript);
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID, { send_page_view: true });

  // Microsoft Clarity: official loader, already async.
  (function (c, l, a, r, i, t, y) {
    c[a] =
      c[a] ||
      function () {
        (c[a].q = c[a].q || []).push(arguments);
      };
    t = l.createElement(r);
    t.async = 1;
    t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", CLARITY_PROJECT_ID);

  function pagePath() {
    return window.location.pathname || "/";
  }

  function track(eventName, extra) {
    var params = Object.assign({ page_path: pagePath() }, extra || {});
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
    if (typeof window.clarity === "function") {
      window.clarity("event", eventName);
      window.clarity("set", "page_path", pagePath());
    }
  }

  // Named page events on top of automatic GA4 page_view, so Clarity
  // custom/smart events use the same names. Intent pages:
  var path = pagePath();
  if (/\/contact\.html$/.test(path)) track("contact_view");
  else if (/\/pricing\.html$/.test(path)) track("pricing_view");
  else if (/\/founding-fleet\.html$/.test(path)) track("founding_fleet_view");
  else if (/(^|\/)articles(\/|$)/.test(path)) track("article_view");

  // Sitewide mailto conversions. Book a demo buttons on other pages go to
  // contact.html, so demo_request_click will mostly fire there and on faq.html.
  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest && event.target.closest("a[href^='mailto:']");
      if (!link) return;
      var address = (link.getAttribute("href") || "")
        .replace(/^mailto:/i, "")
        .split("?")[0]
        .trim()
        .toLowerCase();
      if (address === "demo@routerockhub.com") track("demo_request_click");
      else if (address === "support@routerockhub.com") track("support_email_click");
    },
    true
  );

  // Fired by the contact demo form after FormSubmit accepts the request.
  document.addEventListener("rr-demo-form-success", function () {
    track("demo_form_submit");
  });
})();
