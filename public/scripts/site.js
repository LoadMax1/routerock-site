(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (header && toggle && nav) {
    function setOpen(open) {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
        document.querySelectorAll(".menu.is-open").forEach(function (menu) {
          menu.classList.remove("is-open");
          var button = menu.querySelector("button");
          if (button) button.setAttribute("aria-expanded", "false");
        });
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
    document.querySelectorAll(".menu > button").forEach(function (button) {
      button.addEventListener("click", function () {
        var menu = button.parentElement;
        var open = !menu.classList.contains("is-open");
        document.querySelectorAll(".menu.is-open").forEach(function (other) {
          if (other !== menu) {
            other.classList.remove("is-open");
            var otherButton = other.querySelector("button");
            if (otherButton) otherButton.setAttribute("aria-expanded", "false");
          }
        });
        menu.classList.toggle("is-open", open);
        button.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  var nodes = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window && nodes.length) {
    document.documentElement.classList.add("can-reveal");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) node.classList.add("is-in");
      else observer.observe(node);
    });
  }

  if (!reduce) {
    var parallax = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    if (parallax.length) {
      var ticking = false;
      var onScroll = function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          parallax.forEach(function (node) {
            var rect = node.getBoundingClientRect();
            var shift = Math.max(-18, Math.min(18, (rect.top - window.innerHeight * 0.4) * -0.04));
            node.style.transform = "translate3d(0," + shift.toFixed(1) + "px,0)";
          });
          ticking = false;
        });
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  var calc = document.getElementById("cost-calc");
  if (calc) {
    var trucks = document.getElementById("calc-trucks");
    var result = document.getElementById("calc-result");
    function money(value) {
      var fixed = (Math.round(value * 100) / 100).toFixed(2);
      return fixed.slice(-3) === ".00" ? "$" + fixed.slice(0, -3) : "$" + fixed;
    }
    function renderCalc() {
      var count = parseInt(trucks.value, 10);
      var annual = calc.querySelector("input[name='cycle']:checked");
      var yearly = annual && annual.value === "year";
      if (!count || count < 1) {
        result.textContent = "Enter the number of trucks on the roster.";
        return;
      }
      if (count >= 26) {
        result.textContent = "Fleet is 26 or more trucks, priced by quote.";
        return;
      }
      var rate = yearly ? 12 : 15;
      var total = count * rate;
      var line =
        count +
        (count === 1 ? " truck" : " trucks") +
        " on Core: " +
        money(total) +
        " per month" +
        (yearly ? ", " + money(total * 12) + " billed annually." : ".");
      if (count === 1) {
        line = "Free is $0 for 1 truck and 1 driver, without GPS. " + line;
      }
      if (!yearly) {
        line += " Founding offer on monthly Core: " + money(count * 11.25) + " per month.";
      } else {
        line += " The founding offer does not stack with the annual discount.";
      }
      result.textContent = line;
    }
    calc.addEventListener("input", renderCalc);
    calc.addEventListener("change", renderCalc);
    renderCalc();
  }

  var demoForm = document.getElementById("demo-form");
  if (!demoForm) return;
  var demoStatus = document.getElementById("demo-form-status");
  var demoSubmit = demoForm.querySelector("[type='submit']");
  var demoSending = false;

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
      if (field.type === "hidden" || field.type === "file" || field.name === "_honey") return;
      if (field.checkValidity()) return;
      if (!firstInvalid) firstInvalid = field;
      field.setAttribute("aria-invalid", "true");
      var error = document.getElementById(field.getAttribute("aria-describedby") || "");
      if (error) error.textContent = demoFieldMessage(field);
    });
    if (firstInvalid) firstInvalid.focus();
  }
  function showDemoStatus(message) {
    if (!demoStatus) return;
    demoStatus.hidden = false;
    demoStatus.textContent = message;
  }

  function jpegPdf(bytes, pxW, pxH) {
    var pageW = 612;
    var pageH = 792;
    var maxW = 540;
    var maxH = 720;
    var scale = Math.min(maxW / pxW, maxH / pxH);
    var dw = (pxW * scale).toFixed(2);
    var dh = (pxH * scale).toFixed(2);
    var x = ((pageW - dw) / 2).toFixed(2);
    var y = ((pageH - dh) / 2).toFixed(2);
    var content = "q " + dw + " 0 0 " + dh + " " + x + " " + y + " cm /Im Do Q";
    var header = "%PDF-1.4\n";
    var objects = [];
    objects.push("1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n");
    objects.push("2 0 obj << /Type /Pages /Count 1 /Kids [3 0 R] >> endobj\n");
    objects.push(
      "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 " +
        pageW +
        " " +
        pageH +
        "] /Contents 4 0 R /Resources << /XObject << /Im 5 0 R >> >> >> endobj\n"
    );
    objects.push("4 0 obj << /Length " + content.length + " >> stream\n" + content + "\nendstream\nendobj\n");
    var imageDict =
      "5 0 obj << /Type /XObject /Subtype /Image /Width " +
      pxW +
      " /Height " +
      pxH +
      " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " +
      bytes.length +
      " >> stream\n";
    var encoder = new TextEncoder();
    var parts = [encoder.encode(header)];
    objects.forEach(function (obj) {
      parts.push(encoder.encode(obj));
    });
    parts.push(encoder.encode(imageDict));
    parts.push(bytes);
    parts.push(encoder.encode("\nendstream\nendobj\n"));
    var offsets = [];
    var cursor = 0;
    parts.forEach(function (part, index) {
      if (index > 0 && index < 6) offsets.push(cursor);
      cursor += part.length;
    });
    var xrefAt = cursor;
    var xref = "xref\n0 6\n0000000000 65535 f \n";
    offsets.forEach(function (offset) {
      xref += String(offset).padStart(10, "0") + " 00000 n \n";
    });
    xref += "trailer << /Size 6 /Root 1 0 R >>\nstartxref\n" + xrefAt + "\n%%EOF";
    parts.push(encoder.encode(xref));
    var total = parts.reduce(function (sum, part) {
      return sum + part.length;
    }, 0);
    var pdf = new Uint8Array(total);
    var at = 0;
    parts.forEach(function (part) {
      pdf.set(part, at);
      at += part.length;
    });
    return pdf;
  }

  function attachPdf() {
    var input = document.getElementById("demo-pdf");
    if (!input || typeof DataTransfer !== "function" || !document.createElement("canvas").getContext) {
      return Promise.resolve();
    }
    var canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1160;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#1F2A44";
    ctx.fillRect(0, 0, canvas.width, 16);
    var fields = [
      ["Name", demoValue("demo-name")],
      ["Company", demoValue("demo-company")],
      ["Email", demoValue("demo-email")],
      ["Phone", demoValue("demo-phone") || "—"],
      ["Trucks in fleet", demoValue("demo-trucks")],
      ["Message", demoValue("demo-message") || "—"],
    ];
    function drawText() {
      ctx.fillStyle = "#1F2A44";
      ctx.font = "800 28px sans-serif";
      ctx.fillText("RouteRock demo request", 48, 88);
      ctx.font = "16px sans-serif";
      ctx.fillStyle = "#4B5563";
      ctx.fillText("demo@routerockhub.com", 48, 118);
      var y = 180;
      fields.forEach(function (row) {
        ctx.fillStyle = "#F58220";
        ctx.font = "700 13px sans-serif";
        ctx.fillText(row[0].toUpperCase(), 48, y);
        ctx.fillStyle = "#1F2A44";
        ctx.font = "22px sans-serif";
        var words = String(row[1]).split(/\s+/);
        var line = "";
        y += 28;
        words.forEach(function (word) {
          var next = line ? line + " " + word : word;
          if (ctx.measureText(next).width > 800) {
            ctx.fillText(line, 48, y);
            line = word;
            y += 28;
          } else line = next;
        });
        if (line) ctx.fillText(line, 48, y);
        y += 42;
      });
    }
    var logo = new Image();
    logo.src = "/assets/brand/logo-horizontal.svg";
    var drawn = new Promise(function (resolve) {
      var finished = false;
      var finish = function () {
        if (finished) return;
        finished = true;
        try {
          if (logo.naturalWidth) ctx.drawImage(logo, 560, 48, 280, 68);
        } catch (err) {}
        drawText();
        resolve();
      };
      if (logo.complete && logo.naturalWidth) finish();
      else {
        logo.onload = finish;
        logo.onerror = finish;
        window.setTimeout(finish, 700);
      }
    });
    return drawn.then(function () {
      return new Promise(function (resolve) {
        canvas.toBlob(
          function (blob) {
            if (!blob) {
              resolve();
              return;
            }
            blob.arrayBuffer().then(function (buffer) {
              try {
                var pdf = jpegPdf(new Uint8Array(buffer), canvas.width, canvas.height);
                var file = new File([pdf], "routerock-demo-request.pdf", { type: "application/pdf" });
                var transfer = new DataTransfer();
                transfer.items.add(file);
                input.files = transfer.files;
              } catch (err) {}
              resolve();
            }, resolve);
          },
          "image/jpeg",
          0.86
        );
      });
    });
  }

  demoForm.addEventListener(
    "submit",
    function (event) {
      if (demoSending) return;
      event.preventDefault();
      clearDemoErrors();
      if (demoStatus) {
        demoStatus.hidden = true;
        demoStatus.textContent = "";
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
        showDemoStatus("Request sent. It went to demo@routerockhub.com. We'll use the email you entered to set up the demo.");
        return;
      }
      var replyTo = document.getElementById("demo-replyto");
      if (replyTo) replyTo.value = demoValue("demo-email");
      demoSending = true;
      if (demoSubmit) {
        demoSubmit.disabled = true;
        demoSubmit.textContent = "Sending...";
        demoSubmit.setAttribute("aria-busy", "true");
      }
      showDemoStatus("Sending...");
      document.dispatchEvent(new CustomEvent("rr-demo-form-success"));
      var posted = false;
      function postForm() {
        if (posted) return;
        posted = true;
        demoForm.submit();
      }
      var guard = window.setTimeout(postForm, 1800);
      attachPdf().then(function () {
        window.clearTimeout(guard);
        window.setTimeout(postForm, 400);
      }, function () {
        window.clearTimeout(guard);
        window.setTimeout(postForm, 400);
      });
    },
    true
  );
})();
