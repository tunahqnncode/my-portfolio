/* Header and footer, built once from SITE so every page stays in sync.
   Mount points: <header data-header></header>  <footer data-footer></footer>
   The current page comes from <body data-page="...">. */
(function () {
  var S = window.SITE;
  var page = document.body.getAttribute("data-page");
  var esc = window.esc;

  function markHtml(label) {
    return '<a class="mark" href="index.html" aria-label="' + label + '">' +
      '<svg class="mark__logo" aria-hidden="true"><use href="#logo"/></svg>' +
      '<span class="mark__word">tbalci<span class="mark__dot">.dev</span></span></a>';
  }

  function storeLink(cls, label) {
    if (!S.storeOpen) return "";
    return '<a class="' + cls + '" href="' + esc(S.storeUrl) + '" target="_blank" rel="noopener">' + label + icon("external", "icon--sm") + "</a>";
  }

  // ---------- Header ----------
  var header = document.querySelector("[data-header]");
  if (header) {
    var links = S.nav.map(function (n) {
      return '<a class="nav__link" href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>";
    }).join("");
    var sheetLinks = S.nav.map(function (n) {
      return '<a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + "><span>" + esc(n.label) + "</span>" + icon("arrowRight") + "</a>";
    }).join("");

    header.className = "header" + (header.hasAttribute("data-signal") ? " header--signal" : "");
    header.innerHTML =
      '<div class="wrap header__in">' +
        markHtml("tbalci.dev anasayfa") +
        '<nav class="nav" aria-label="Ana menü">' + links + "</nav>" +
        storeLink("btn btn--ink btn--sm header__store", "FiveM Store") +
        '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="sheet" aria-label="Menüyü aç">' + icon("menu") + "</button>" +
      "</div>" +
      '<div class="sheet" id="sheet" hidden>' +
        '<nav class="sheet__links" aria-label="Ana menü">' + sheetLinks + "</nav>" +
        storeLink("btn btn--ink", "FiveM Store") +
      "</div>";

    var btn = header.querySelector(".menu-btn");
    var sheet = header.querySelector(".sheet");
    var setOpen = function (open) {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      btn.innerHTML = icon(open ? "close" : "menu");
      sheet.hidden = !open;
      document.body.classList.toggle("no-scroll", open);
    };
    btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
    sheet.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sheet.hidden) { setOpen(false); btn.focus(); } });
    window.addEventListener("resize", function () { if (window.innerWidth > 900 && !sheet.hidden) setOpen(false); });

    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 4); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------- Footer ----------
  var footer = document.querySelector("[data-footer]");
  if (footer) {
    footer.className = "footer";
    footer.innerHTML =
      '<div class="wrap">' +
        '<div class="footer__top">' +
          '<div class="footer__brand">' + markHtml("tbalci.dev") +
            '<p class="footer__line">' + esc(S.name) + ". Web siteleri, arayüzler ve FiveM scriptleri geliştiriyorum.</p></div>" +
          '<div><h2 class="footer__h">Sayfalar</h2><ul class="footer__list">' +
            S.nav.map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>"; }).join("") +
            (S.storeOpen ? '<li><a href="' + esc(S.storeUrl) + '" target="_blank" rel="noopener">FiveM Store' + icon("external", "icon--sm") + "</a></li>" : "") +
          "</ul></div>" +
          '<div><h2 class="footer__h">Bağlantılar</h2><ul class="footer__list">' +
            '<li><a href="mailto:' + esc(S.email) + '">' + icon("mail", "icon--sm") + esc(S.email) + "</a></li>" +
            S.socials.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + icon(s.icon, "icon--sm") + esc(s.name) + "</a></li>"; }).join("") +
          "</ul></div>" +
        "</div>" +
        '<div class="footer__bottom"><p>© ' + new Date().getFullYear() + " " + esc(S.name) + "</p><p>tbalci.dev</p></div>" +
      "</div>";
  }
})();
