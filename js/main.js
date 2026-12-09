/* Fills the data-driven parts of each page. Every block runs only if its element exists. */
(function () {
  var S = window.SITE, R = window.R, esc = window.esc;
  var $ = function (sel) { return document.querySelector(sel); };
  var fill = function (sel, html) { var el = $(sel); if (el) el.innerHTML = html; };

  // Projects
  fill("[data-projects='featured']", PROJECTS.filter(function (p) { return p.featured; }).slice(0, 3).map(function (p) { return R.projectCard(p); }).join(""));
  fill("[data-projects='all']", PROJECTS.map(function (p) { return R.projectCard(p); }).join(""));
  var count = $("[data-project-count]");
  if (count) count.textContent = PROJECTS.length;

  // Services
  fill("[data-services='rows']", SERVICES.map(R.serviceRow).join(""));
  fill("[data-services='active']", SERVICES.filter(function (s) { return s.status === "active"; }).map(R.serviceDetail).join(""));
  fill("[data-services='soon']", SERVICES.filter(function (s) { return s.status === "soon"; }).map(R.soonCard).join(""));

  // Skills
  var skillRows = function (list) {
    return list.map(function (s) { return '<li class="skill-row"><span class="skill-row__name">' + esc(s.name) + '</span><span class="skill-row__level">' + esc(s.level) + "</span></li>"; }).join("");
  };
  fill("[data-skills='using']", skillRows(SKILLS.using));
  fill("[data-skills='next']", skillRows(SKILLS.next));
  fill("[data-skills='inline-using']", SKILLS.using.map(function (s) { return '<li class="tag">' + esc(s.name) + "</li>"; }).join(""));
  fill("[data-skills='inline-next']", SKILLS.next.map(function (s) { return '<li class="tag">' + esc(s.name) + "</li>"; }).join(""));

  // FiveM store button and address
  document.querySelectorAll("[data-store-button]").forEach(function (el) { el.outerHTML = R.storeButton(el.getAttribute("data-store-button")); });

  // Site-wide values in page markup: <a data-email> and <span data-site="city">
  document.querySelectorAll("[data-email]").forEach(function (a) { a.href = "mailto:" + S.email; a.textContent = S.email; });
  document.querySelectorAll("[data-site]").forEach(function (el) { el.textContent = S[el.getAttribute("data-site")] || ""; });

  // Social list (contact page)
  fill("[data-socials]", S.socials.map(function (s) {
    return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + icon(s.icon) + esc(s.name) + "</a><span>" + esc(s.handle) + "</span></li>";
  }).join(""));

  // Live Istanbul time on the home page
  var clock = $("[data-clock]");
  if (clock) {
    var fmt = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });
    var tick = function () { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }
})();
