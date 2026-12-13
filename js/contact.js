// Contact form: client-side validation + mailto delivery (static-hosting friendly).
// The recipient comes from the form's action="mailto:..." attribute, so the form
// still works (basic mailto) without JavaScript.
// If <form data-endpoint="https://formspree.io/f/xxxx"> is set, it submits there via fetch instead.
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var button = document.getElementById("submit-form");
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setStatus(text, kind) {
    status.textContent = text;
    status.className = kind || "";
  }

  function invalid(field, text) {
    field.setAttribute("aria-invalid", "true");
    setStatus(text, "error");
    field.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    Array.prototype.forEach.call(form.elements, function (el) {
      el.removeAttribute("aria-invalid");
    });

    var data = {
      firstname: form.firstname.value.trim(),
      lastname: form.lastname.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    if (form.website.value) return; // honeypot tripped: silently drop
    if (!data.firstname) return invalid(form.firstname, "Please enter your first name.");
    if (!EMAIL_RE.test(data.email)) return invalid(form.email, "Please enter a valid email address.");
    if (data.message.length < 10) return invalid(form.message, "Message must be at least 10 characters.");

    var endpoint = form.getAttribute("data-endpoint");
    if (endpoint) {
      button.disabled = true;
      setStatus("Sending...");
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          form.reset();
          setStatus("Thanks! Your message has been sent.", "ok");
        })
        .catch(function () {
          setStatus("Could not send the message. Please email me directly.", "error");
        })
        .then(function () {
          button.disabled = false;
        });
      return;
    }

    var to = (form.getAttribute("action") || "").replace(/^mailto:/, "");
    var subject = ("Portfolio contact from " + data.firstname + " " + data.lastname).trim();
    var body = data.message + "\n\n" + data.firstname + " " + data.lastname + "\n" + data.email;
    window.location.href =
      "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    setStatus("Opening your email app. If nothing happens, please email me directly.", "ok");
  });
})();
