/* Contact form: validation, Turnstile captcha and sending to /api/contact.
   No keys or addresses are handled here: the server function holds the secrets. */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var S = window.SITE;
  var status = document.getElementById("form-status");
  var submit = form.querySelector('button[type="submit"]');
  var TOPICS = ["web", "fullstack", "fivem", "mobile", "collab", "other"];

  // ?konu=fivem pre-selects the subject (links from the services page)
  var pre = new URLSearchParams(location.search).get("konu");
  if (pre && TOPICS.indexOf(pre) >= 0) form.elements.topic.value = pre;

  // Opening the file directly (file://) can't reach the server function
  if (location.protocol === "file:") {
    showStatus("info", "Form, site yayına alındığında çalışır. Şimdilik doğrudan e-posta gönderebilirsin: " + S.email);
  }

  // ---------- Turnstile (optional, only when a site key is set) ----------
  var turnstileId = null;
  if (S.turnstileSiteKey) {
    window.onTurnstileLoad = function () {
      turnstileId = window.turnstile.render("#turnstile", { sitekey: S.turnstileSiteKey, theme: "light", language: "tr" });
    };
    var s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad&render=explicit";
    s.async = true;
    document.head.appendChild(s);
  } else {
    var box = document.getElementById("turnstile");
    if (box) box.hidden = true;
  }

  // ---------- Validation ----------
  var rules = {
    name: [function (v) { return v.trim().length >= 2; }, "Adını yaz."],
    email: [function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, "ornek@mail.com gibi geçerli bir e-posta adresi yaz."],
    topic: [function (v) { return TOPICS.indexOf(v) >= 0; }, "Bir konu seç."],
    message: [function (v) { return v.trim().length >= 10; }, "Mesajın en az 10 karakter olsun."]
  };

  function check(name) {
    var field = form.elements[name];
    var ok = rules[name][0](field.value);
    var err = document.getElementById("err-" + name);
    field.setAttribute("aria-invalid", String(!ok));
    err.textContent = ok ? "" : rules[name][1];
    err.hidden = ok;
    return ok;
  }
  Object.keys(rules).forEach(function (name) {
    var field = form.elements[name];
    field.addEventListener("blur", function () { if (field.value) check(name); });
    field.addEventListener("input", function () { if (field.getAttribute("aria-invalid") === "true") check(name); });
  });

  function showStatus(kind, text) {
    var ic = { ok: "check", error: "alert", info: "info" }[kind];
    status.className = "notice" + (kind === "ok" ? " notice--ok" : kind === "error" ? " notice--error" : "");
    status.innerHTML = icon(ic) + "<span></span>";
    status.querySelector("span").textContent = text;
    status.hidden = false;
  }

  // ---------- Submit ----------
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (n) { return !check(n); });
    if (bad.length) { form.elements[bad[0]].focus(); return; }

    var token = "";
    if (S.turnstileSiteKey) {
      token = window.turnstile ? window.turnstile.getResponse(turnstileId) : "";
      if (!token) { showStatus("error", "Göndermeden önce robot olmadığını doğrula."); return; }
    }

    submit.disabled = true;
    submit.textContent = "Gönderiliyor…";

    fetch(S.contactEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        topic: form.elements.topic.value,
        message: form.elements.message.value.trim(),
        website: form.elements.website.value,   // honeypot, must stay empty
        token: token
      })
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok, error: j.error, code: r.status + (j.error ? " " + j.error : "") + (j.detail ? " (" + j.detail + ")" : "") }; }); })
      .then(function (res) {
        if (res.ok) {
          form.reset();
          Object.keys(rules).forEach(function (n) { form.elements[n].removeAttribute("aria-invalid"); });
          showStatus("ok", "Mesajın ulaştı. Verdiğin e-posta adresine dönüş yapacağım.");
        } else if (res.error === "captcha") {
          showStatus("error", "Robot doğrulaması geçmedi. Sayfayı yenileyip tekrar dene.");
        } else {
          showStatus("error", "Mesaj gönderilemedi. Biraz sonra tekrar dene ya da doğrudan " + S.email + " adresine yaz. Hata kodu: " + res.code);
        }
      })
      .catch(function () {
        showStatus("error", "Sunucuya ulaşılamadı. Bağlantını kontrol et ya da doğrudan " + S.email + " adresine yaz.");
      })
      .then(function () {
        submit.disabled = false;
        submit.textContent = "Mesajı gönder";
        if (window.turnstile && turnstileId !== null) window.turnstile.reset(turnstileId);
      });
  });
})();