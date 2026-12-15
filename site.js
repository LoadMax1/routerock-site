(function () {
  document.documentElement.classList.add("js");

  // Bind before any later code can throw. The form action is FormSubmit, so a
  // missed listener still must not POST this page (GitHub Pages returns 405).
  var demoForm = document.getElementById("demo-form");
  if (demoForm) {
    var demoStatus = document.getElementById("demo-form-status");
    var demoSubmit = demoForm.querySelector("[type='submit']");

    function demoValue(id) {
      var field = document.getElementById(id);
      return field ? field.value.trim() : "";
    }

    function demoFieldMessage(input) {
      if (input.validity.valueMissing) {
        if (input.id === "demo-name") return "Enter your name.";
        if (input.id === "demo-company") return "Enter your company.";
        if (input.id === "demo-email") return "Enter your email.";
        if (input.id === "demo-trucks") return "Enter how many trucks are in the fleet.";
        return "Fill in this field.";
      }
      if (input.validity.typeMismatch && input.type === "email") return "Enter a valid email.";
      return input.validationMessage || "Check this field.";
    }

    function clearDemoErrors() {
      demoForm.querySelectorAll(".field-error").forEach(function (node) {
        node.textContent = "";
      });
      demoForm.querySelectorAll("input, textarea").forEach(function (field) {
        field.removeAttribute("aria-invalid");
      });
    }

    function showDemoErrors() {
      var firstInvalid = null;
      demoForm.querySelectorAll("input, textarea").forEach(function (field) {
        if (field.type === "hidden" || field.name === "_honey") return;
        if (field.checkValidity()) return;
        if (!firstInvalid) firstInvalid = field;
        field.setAttribute("aria-invalid", "true");
        var error = document.getElementById(field.getAttribute("aria-describedby") || "");
        if (error) error.textContent = demoFieldMessage(field);
      });
      if (firstInvalid) firstInvalid.focus();
    }

    function showDemoStatus(kind, message) {
      if (!demoStatus) return;
      demoStatus.hidden = false;
      demoStatus.className = "form-status is-" + kind;
      demoStatus.textContent = message;
      demoStatus.focus();
    }

    demoForm.addEventListener(
      "submit",
      function (event) {
        event.preventDefault();
        clearDemoErrors();
        if (demoStatus) {
          demoStatus.hidden = true;
          demoStatus.textContent = "";
          demoStatus.className = "form-status";
        }
        demoForm.querySelectorAll("[required]").forEach(function (field) {
          field.value = field.value.trim();
        });
        if (!demoForm.checkValidity()) {
          showDemoErrors();
          return;
        }

        var honey = demoForm.querySelector("[name='_honey']");
        if (honey && honey.value.trim()) {
          demoForm.hidden = true;
          showDemoStatus(
            "success",
            "Request sent. It went to demo@routerockhub.com. We'll use the email you entered to set up the demo."
          );
          return;
        }

        var email = demoValue("demo-email");
        var payload = {
          Name: demoValue("demo-name"),
          Company: demoValue("demo-company"),
          Email: email,
          _replyto: email,
          Phone: demoValue("demo-phone"),
          "Trucks in fleet": demoValue("demo-trucks"),
          Message: demoValue("demo-message"),
          _subject: "RouteRock demo request",
          _template: "table",
          _captcha: "false",
          _honey: ""
        };

        if (demoSubmit) demoSubmit.disabled = true;
        var controller = typeof AbortController === "function" ? new AbortController() : null;
        var timer = window.setTimeout(function () {
          if (controller) controller.abort();
        }, 20000);
        var request = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        };
        if (controller) request.signal = controller.signal;

        fetch("https://formsubmit.co/ajax/demo@routerockhub.com", request)
          .then(function (response) {
            return response.text().then(function (text) {
              var body = null;
              try {
                body = text ? JSON.parse(text) : null;
              } catch (err) {
                body = null;
              }
              return { ok: response.ok, body: body };
            });
          })
          .then(function (result) {
            window.clearTimeout(timer);
            var accepted =
              result.ok &&
              result.body &&
              (result.body.success === true || result.body.success === "true");
            if (!accepted) throw new Error("formsubmit");
            demoForm.hidden = true;
            showDemoStatus(
              "success",
              "Request sent. It went to demo@routerockhub.com. We'll use the email you entered to set up the demo."
            );
            document.dispatchEvent(new CustomEvent("rr-demo-form-success"));
          })
          .catch(function () {
            window.clearTimeout(timer);
            if (demoSubmit) demoSubmit.disabled = false;
            showDemoStatus(
              "error",
              "The form did not send. Try again, or email demo@routerockhub.com."
            );
          });
      },
      true
    );
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nodes = document.querySelectorAll(".reveal");
  var root = document.documentElement;

  if (!reduce && "IntersectionObserver" in window) {
    var pending = [];
    nodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        node.classList.add("is-in");
      } else {
        pending.push(node);
      }
    });
    root.classList.add("can-reveal");
    if (pending.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px", threshold: 0.12 }
      );
      pending.forEach(function (node) {
        observer.observe(node);
      });
    }
  }

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  document.querySelectorAll(".faq details").forEach(function (details) {
    if (location.hash && details.id === location.hash.slice(1)) details.open = true;
  });

  if (!reduce) {
    document.querySelectorAll(".faq details").forEach(function (details) {
      var summary = details.querySelector("summary");
      var panel = details.querySelector(".faq-panel");
      if (!summary || !panel) return;
      if (details.open) panel.style.height = "auto";
      summary.addEventListener("click", function (event) {
        event.preventDefault();
        var open = details.open;
        if (open) {
          panel.style.height = panel.scrollHeight + "px";
          requestAnimationFrame(function () {
            panel.style.height = "0px";
          });
          var closeDone = function (ev) {
            if (ev.propertyName !== "height") return;
            details.open = false;
            panel.style.height = "";
            panel.removeEventListener("transitionend", closeDone);
          };
          panel.addEventListener("transitionend", closeDone);
        } else {
          details.open = true;
          panel.style.height = "0px";
          var end = panel.scrollHeight;
          requestAnimationFrame(function () {
            panel.style.height = end + "px";
          });
          var openDone = function (ev) {
            if (ev.propertyName !== "height") return;
            panel.style.height = "auto";
            panel.removeEventListener("transitionend", openDone);
          };
          panel.addEventListener("transitionend", openDone);
        }
      });
    });
  }

  var tabs = document.querySelector("[data-tabs]");
  if (tabs) {
    var tabButtons = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(tabs.querySelectorAll('[role="tabpanel"]'));
    function selectTab(next, focus) {
      tabButtons.forEach(function (button) {
        var on = button === next;
        button.setAttribute("aria-selected", on ? "true" : "false");
        button.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(button.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) next.focus();
    }
    panels.forEach(function (panel, index) {
      panel.hidden = index !== 0;
    });
    tabButtons.forEach(function (button, index) {
      button.tabIndex = index === 0 ? 0 : -1;
      button.addEventListener("click", function () {
        selectTab(button, false);
      });
      button.addEventListener("keydown", function (event) {
        var key = event.key;
        var nextIndex = index;
        if (key === "ArrowRight" || key === "ArrowDown") nextIndex = (index + 1) % tabButtons.length;
        else if (key === "ArrowLeft" || key === "ArrowUp") nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        else if (key === "Home") nextIndex = 0;
        else if (key === "End") nextIndex = tabButtons.length - 1;
        else return;
        event.preventDefault();
        selectTab(tabButtons[nextIndex], true);
      });
    });
  }

  var banner = document.getElementById("founding-banner");
  if (banner && !root.classList.contains("offer-dismissed")) {
    document.body.classList.add("has-offer-banner");
    var dismiss = banner.querySelector(".offer-dismiss");
    function dismissBanner() {
      try {
        localStorage.setItem("rr-founding-dismissed", "1");
      } catch (err) {}
      root.classList.add("offer-dismissed");
      banner.hidden = true;
      document.body.classList.remove("has-offer-banner");
      var cta = document.querySelector(".hero-actions .button");
      if (cta) cta.focus();
    }
    if (dismiss) dismiss.addEventListener("click", dismissBanner);
    banner.addEventListener("keydown", function (event) {
      if (event.key === "Escape") dismissBanner();
    });
  } else if (banner) {
    banner.hidden = true;
  }

  if (!header) return;
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    setOpen(!header.classList.contains("is-open"));
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!header.classList.contains("is-open")) return;
    if (header.contains(event.target)) return;
    setOpen(false);
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
})();
