/* Small helpers and HTML renderers shared by several pages. */
(function () {
  // Escape any text before it goes into an HTML string
  window.esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var esc = window.esc;

  function host(url) { try { return new URL(url).host; } catch (e) { return ""; } }

  function projectCard(p) {
    var media = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || p.title) + '" loading="lazy" width="1600" height="729">'
      : '<div class="project__frame" aria-hidden="true"><div class="project__bar"><i></i><i></i><i></i><span class="project__url">' + esc(host(p.demo || p.github)) + '</span></div><div class="project__name"><span>' + esc(p.title) + "</span></div></div>";
    var links = "";
    if (p.demo) links += '<a class="btn btn--ink btn--sm" href="' + esc(p.demo) + '" target="_blank" rel="noopener">Canlı demo' + icon("external", "icon--sm") + "</a>";
    if (p.github) links += '<a class="link" href="' + esc(p.github) + '" target="_blank" rel="noopener">' + icon("github", "icon--sm") + "Kodu gör</a>";
    return '<li><article class="project">' +
      '<div class="project__media">' + media + "</div>" +
      '<div class="project__body">' +
        '<div class="project__top"><span>' + esc(p.kind) + "</span></div>" +
        '<h3 class="project__title">' + esc(p.title) + "</h3>" +
        '<p class="project__desc">' + esc(p.description) + "</p>" +
        '<ul class="tags">' + p.tags.map(function (t) { return '<li class="tag">' + esc(t) + "</li>"; }).join("") + "</ul>" +
        (links ? '<div class="project__links">' + links + "</div>" : "") +
      "</div>" +
    "</article></li>";
  }

  function badge(s) {
    return s.status === "active"
      ? '<span class="badge badge--active">Aktif</span>'
      : '<span class="badge badge--soon">Yakında</span>';
  }

  // FiveM store button: a real link once the store is live, otherwise an honest "coming soon" state
  function storeButton(cls) {
    var S = window.SITE;
    if (S.storeOpen) return '<a class="' + cls + '" href="' + esc(S.storeUrl) + '" target="_blank" rel="noopener">Store\'a git' + icon("external", "icon--sm") + "</a>";
    return '<button type="button" class="' + cls + '" disabled>Store çok yakında</button>';
  }

  // Compact row (home page)
  function serviceRow(s) {
    var end = badge(s);
    if (s.store) end += window.SITE.storeOpen ? '<a class="link" href="' + esc(window.SITE.storeUrl) + '" target="_blank" rel="noopener">Store' + icon("external", "icon--sm") + "</a>" : "";
    return '<li class="service' + (s.status === "soon" ? " service--soon" : "") + '">' +
      '<span class="service__icon">' + icon(s.icon) + "</span>" +
      '<h3 class="service__name">' + esc(s.name) + "</h3>" +
      '<p class="service__text">' + esc(s.short) + "</p>" +
      '<div class="service__end">' + end + "</div></li>";
  }

  // Detailed block (services page)
  function serviceDetail(s) {
    var action = s.store
      ? storeButton("btn btn--ink") + '<a class="link" href="iletisim.html?konu=' + s.topic + '">Özel script için yaz</a>'
      : '<a class="btn btn--ink" href="iletisim.html?konu=' + s.topic + '">Bu hizmet için yaz</a>';
    return '<article class="svc" id="' + s.id + '">' +
      '<div class="svc__head">' +
        '<div class="svc__title"><span class="service__icon">' + icon(s.icon) + '</span><h2 class="h3">' + esc(s.name) + "</h2></div>" +
        badge(s) +
        '<p class="text">' + esc(s.text) + "</p>" +
      "</div>" +
      '<div class="svc__body">' +
        '<ul class="checks">' + s.points.map(function (p) { return "<li>" + icon("check", "icon--sm") + "<span>" + esc(p) + "</span></li>"; }).join("") + "</ul>" +
        '<div class="hero__actions">' + action + "</div>" +
      "</div>" +
    "</article>";
  }

  function soonCard(s) {
    return '<li class="soon-card"><span class="service__icon">' + icon(s.icon) + "</span>" +
      '<div><h3 class="h3">' + esc(s.name) + "</h3><p>" + esc(s.short) + "</p></div>" + badge(s) + "</li>";
  }

  window.R = { projectCard: projectCard, serviceRow: serviceRow, serviceDetail: serviceDetail, soonCard: soonCard, storeButton: storeButton };
})();
