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

  // Phone menu: a button in the header opens a full-screen list of the pages
  (function () {
    var nav = document.querySelector('nav');
    if (!nav || !nav.querySelector('.nl')) return;
    nav.classList.add('mnav');
    var root = document.documentElement;
    var btn = document.createElement('button');
    btn.className = 'mbtn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Open menu'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<i></i><i></i>';
    nav.parentNode.insertBefore(btn, nav.nextSibling);

    var ov = document.createElement('div');
    ov.className = 'mov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Menu');
    var links = Array.prototype.map.call(nav.querySelectorAll('a.nl'), function (a) {
      return '<a href="' + a.getAttribute('href') + '"' + (a.classList.contains('on') ? ' class="on"' : '') + '>' + a.textContent + '</a>';
    }).join('');
    ov.innerHTML = '<div class="mtop"><span class="cap">Menu</span><button class="mx" type="button" aria-label="Close menu"><i></i><i></i></button></div>' +
      '<div class="mlinks">' + links + '</div>' +
      '<div class="mfoot"><span class="cap">Contact</span><a href="tel:+919727773772">+91 97277 73772</a><a href="mailto:sorathiya.vishal@gmail.com">sorathiya.vishal@gmail.com</a></div>';
    document.body.appendChild(ov);

    function setOpen(on) {
      ov.classList.toggle('open', on);
      root.classList.toggle('menu-open', on);
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      root.style.overflow = on ? 'hidden' : '';
      if (lenis) { on ? lenis.stop() : lenis.start(); }
    }
    btn.addEventListener('click', function () { setOpen(true); });
    ov.querySelector('.mx').addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 720) setOpen(false); });
    window.addEventListener('pageshow', function () { setOpen(false); });
  })();
})();
