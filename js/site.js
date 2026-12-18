(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sc = document.scrollingElement || document.documentElement;

  // Smooth scrolling
  var lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new window.Lenis({ lerp: 0.12, wheelMultiplier: 1, smoothWheel: true, anchors: true, autoRaf: true });
  }

  // Line drawings that draw themselves as you scroll
  var arts = Array.prototype.slice.call(document.querySelectorAll('svg.art'));
  if (arts.length) {
    var upd = function () {
      var vh = window.innerHeight;
      arts.forEach(function (s) {
        var r = s.getBoundingClientRect();
        var p = (vh - r.top) / (vh * 0.5 + r.height * 0.7);
        p = Math.max(0, Math.min(1, p));
        s.style.setProperty('--p', reduce ? '1' : p.toFixed(4));
      });
    };
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }

  // Fade the page out before moving to another page of the site
  var pg = document.querySelector('.pg');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !pg || reduce) return;
    if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    var href = a.getAttribute('href');
    if (!href || /^(https?:|mailto:|tel:|#)/.test(href)) return;
    e.preventDefault();
    pg.classList.add('out');
    setTimeout(function () { window.location.href = a.href; }, 320);
  });
  // Coming back with the browser's Back button: show the page again
  window.addEventListener('pageshow', function (ev) {
    if (ev.persisted && pg) pg.classList.remove('out');
  });
})();
