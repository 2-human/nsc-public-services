/* Layout only: every word lives in data/content.js (HUB_DATA). Started from the page views of the previous North Star proposal hub. */
(function () {
  var H = Hub, esc = H.esc;
  function D() { return window.HUB_DATA; }
  /* pictures arrive as data addresses inside data/shots.js; one object address each keeps the pages light */
  var blobs = {};
  function blob(data) {
    if (!data) return '';
    if (!blobs[data]) {
      var p = data.split(','), raw = atob(p[1]), a = new Uint8Array(raw.length);
      for (var i = 0; i < raw.length; i++) a[i] = raw.charCodeAt(i);
      blobs[data] = URL.createObjectURL(new Blob([a], { type: p[0].slice(5).split(';')[0] }));
    }
    return blobs[data];
  }
  /* page copy is trusted HTML authored in content.js */
  function page(p) {
    var head = (p.eyebrow ? '<p class="xl-eyebrow">' + esc(p.eyebrow) + '</p>' : '') + '<h1>' + p.title + '</h1>' + (p.lede ? '<p class="lead">' + p.lede + '</p>' : '') +
      (p.link ? '<div class="xl-go"><a href="' + esc(p.link.url) + '" target="_blank" rel="noopener" aria-label="' + esc(p.link.label + ' ' + p.link.note) + '" title="' + esc(p.link.note) + '">' + esc(p.link.label) + ' ↗</a></div>' : '');
    return '<div class="xl-page">' + (p.photo ? '<div class="xl-bio"><img src="' + blob(D().shots[p.photo.name]) + '" alt="' + esc(p.photo.alt) + '" width="180" height="180"><div>' + head + '</div></div>' : head) + (p.body || '') + next(p.next) + '</div>';
  }
  function next(list) {
    if (!list || !list.length) return '';
    return '<div class="xl-next">' + list.map(function (n, i) { return '<a class="' + (i ? '' : 'xl-primary') + '" href="#' + esc(n[0]) + '">' + esc(n[1]) + ' →</a>'; }).join('') + '</div>';
  }
  function shot(name, alt, cls) {
    return '<button type="button" class="xl-shot' + (cls ? ' ' + cls : '') + '" data-shot="' + esc(name) + '" title="' + esc(D().words.enlarge) + '"><img src="' + blob(D().shots[name]) + '" alt="' + esc(alt || '') + '"></button>';
  }
  function ad(a) {
    return '<div class="xl-ad"><div class="xl-ad__sp"><b>' + esc(a.label) + '</b></div><div class="xl-ad__url">' + esc(a.url) + '</div><div class="xl-ad__h">' + esc(a.headline) + '</div><div class="xl-ad__d">' + esc(a.desc) + '</div></div>';
  }
  function journey(j) {
    var steps = j.steps.map(function (s, i) {
      return '<section class="xl-step" id="step-' + (i + 1) + '"><div class="xl-step__n">' + (i + 1) + '</div><div><h2>' + esc(s.title) + '</h2><p>' + s.text + '</p>' +
        (s.where ? '<div class="xl-where"><b>' + esc(D().words.where) + '</b> ' + esc(s.where) + '</div>' : '') + '</div>' + (s.ad ? ad(s.ad) : '') + (s.shot ? shot(s.shot, s.title) : '') +
        (s.go ? '<div class="xl-go"><a href="#' + esc(s.go[0]) + '">' + esc(s.go[1]) + ' →</a></div>' : '') + '</section>';
    }).join('');
    var p = j.persona;
    return '<div class="xl-page"><p class="xl-eyebrow">' + esc(j.eyebrow) + '</p><h1>' + j.title + '</h1><p class="lead">' + j.lede + '</p>' +
      '<div class="xl-persona"><div class="xl-persona__av">' + esc(p.initials) + '</div><div><b>' + esc(p.name) + '</b><p>' + esc(p.about) + '</p><p>' + esc(p.goal) + '</p></div></div>' +
      '<div class="xl-steps">' + steps + '</div>' + next(j.next) + '</div>';
  }
  /* status tour: every stage of the firm's pipelines on one clickable bar; one panel shows at a time */
  function tour(t) {
    var n = 0, bar = '', panels = '', L = t.labels;
    t.bands.forEach(function (b) {
      bar += '<div class="xl-st__band" style="flex-grow:' + b.stages.length + '"><div class="xl-st__bandlabel"><b>' + esc(b.label) + '</b> <span>' + esc(b.object) + '</span></div><div class="xl-st__segs">';
      b.stages.forEach(function (s) {
        n++;
        bar += '<button type="button" class="xl-st__seg' + (s.end === 1 ? ' xl-st__seg--end' : '') + (n === 1 ? ' on' : '') + '" data-st="' + n + '" data-track-label="' + esc(s.name) + '" aria-controls="st-' + n + '" aria-pressed="' + (n === 1) + '"><i>' + n + '</i><span>' + esc(s.name) + '</span>' + (s.count != null ? '<em>' + esc(s.count) + '</em>' : '') + '</button>';
        panels += '<section class="xl-st__panel" id="st-' + n + '"' + (n === 1 ? '' : ' hidden') + '><p class="xl-eyebrow">' + esc(b.label) + ' · ' + esc(L.stage) + ' ' + n + ' / TOTAL</p><h2>' + esc(s.name) + '</h2>' +
          '<dl class="xl-st__facts">' + ['means', 'next', 'owner'].map(function (k) { return s[k] ? '<dt>' + esc(L[k]) + '</dt><dd>' + esc(s[k]) + '</dd>' : ''; }).join('') +
          '<dt>' + esc(L.count) + '</dt><dd>' + esc(s.count) + ' ' + esc(s.count === 1 ? b.unit : b.units) + '</dd></dl>' +
          '<div class="xl-where"><b>' + esc(L.example) + '</b> ' + esc(b.where) + '</div>' + shot(b.shot, b.where, 'xl-st__shot') +
          '<div class="xl-st__nav"><button type="button" data-st="' + (n - 1) + '"' + (n === 1 ? ' disabled' : '') + '>' + esc(L.prev) + '</button><button type="button" data-st="' + (n + 1) + '" data-last>' + esc(L.nextStage) + '</button></div></section>';
      });
      bar += '</div></div>';
    });
    panels = panels.replace(/TOTAL/g, n).replace('data-st="' + (n + 1) + '" data-last', 'data-st="' + (n + 1) + '" disabled');
    return '<div class="xl-page xl-page--wide"><p class="xl-eyebrow">' + esc(t.eyebrow) + '</p><h1>' + t.title + '</h1><p class="lead">' + t.lede + '</p>' +
      '<div class="xl-st"><div class="xl-st__bar" data-track-component="tabs:pipeline_stages" role="group" aria-label="' + esc(L.bar) + '">' + bar + '</div><p class="xl-st__key">' + esc(L.key) + '</p>' + panels + '</div>' + (t.body || '') + next(t.next) + '</div>';
  }
  H.xl = { shot: shot, next: next, blob: blob };
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('[data-shot]'); if (!im) return;
    var box = document.createElement('dialog'); box.className = 'xl-zoom'; box.innerHTML = '<button type="button" aria-label="' + esc(D().words.close) + '">&times;</button>' + im.innerHTML;
    document.body.appendChild(box); box.addEventListener('click', function () { box.close(); }); box.addEventListener('close', function () { box.remove(); }); box.showModal();
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-st]'), root = b && b.closest('.xl-st');
    if (!root || b.disabled) return;
    var k = b.getAttribute('data-st');
    root.querySelectorAll('.xl-st__seg').forEach(function (x) { var on = x.getAttribute('data-st') === k; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); if (on) x.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
    root.querySelectorAll('.xl-st__panel').forEach(function (x) { x.hidden = x.id !== 'st-' + k; });
    var seg = root.querySelector('.xl-st__bar [data-st="' + k + '"]');   /* announced to nsc.agency/events.js */
    if (window.nscTrack) nscTrack('change', seg, { element_type: 'tab', element_name: seg.getAttribute('data-track-label').toLowerCase().replace(/[^a-z0-9]+/g, '_'), element_position: +k });
    if (b.closest('.xl-st__nav')) root.querySelector('.xl-st__bar').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  H.ready(function (data) {
    var b = data.book; H.foot('<a class="xl-book" href="' + esc(b.url) + '" target="_blank" rel="noopener" title="' + esc(b.note) + '">' + esc(b.label) + '</a>' +
      '<p class="xl-legal"><a href="' + esc(b.privacy.url) + '" target="_blank" rel="noopener">' + esc(b.privacy.label) + '</a> <a href="' + esc(b.cookies.url) + '" data-cookie-settings>' + esc(b.cookies.label) + '</a></p>');
    Object.keys(data.pages).forEach(function (route) { H.route(route, function () { return page(data.pages[route]); }); });
    Object.keys(data.journeys).forEach(function (route) { H.route(route, function () { return journey(data.journeys[route]); }); });
    Object.keys(data.tours || {}).forEach(function (route) { H.route(route, function () { return tour(data.tours[route]); }); });
  });
})();
