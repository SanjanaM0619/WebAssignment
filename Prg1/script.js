/* Theme, shared header/footer, scroll effects */
(function () {
  var root = document.documentElement, theme;
  try { theme = localStorage.getItem('theme'); } catch (e) {}
  if (!theme) theme = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', function () {
    var pages = [['index','Home'],['about','About'],['skills','Skills'],['projects','Projects'],
                 ['experience','Experience'],['achievements','Achievements'],['resume','Resume'],['contact','Contact']];
    var cur = location.pathname.split('/').pop().replace('.html', '') || 'index';
    var links = pages.map(function (p) {
      return '<a href="' + p[0] + '.html"' + (p[0] == cur ? ' aria-current="page"' : '') + '>' + p[1] + '</a>';
    }).join('');

    document.body.insertAdjacentHTML('afterbegin',
      '<div class="bar"></div><header class="top"><a class="logo" href="index.html">Sanjana M</a>' +
      '<nav aria-label="Main">' + links + '</nav>' +
      '<button id="tg" aria-label="Toggle light and dark theme"></button></header>');
    document.body.insertAdjacentHTML('beforeend',
      '<footer>&copy; 2026 Sanjana M. Built with HTML, CSS and JavaScript.</footer>');

    /* Theme toggle */
    var btn = document.getElementById('tg');
    function icon() { btn.textContent = root.dataset.theme == 'dark' ? '\u2600' : '\u263E'; }
    icon();
    btn.onclick = function () {
      theme = root.dataset.theme == 'dark' ? 'light' : 'dark';
      root.dataset.theme = theme;
      try { localStorage.setItem('theme', theme); } catch (e) {}
      btn.classList.remove('spin'); void btn.offsetWidth; btn.classList.add('spin');
      icon();
    };

    /* Print button on the resume page */
    var pr = document.getElementById('print');
    if (pr) pr.onclick = function () { window.print(); };

    /* Header border + reading progress */
    var head = document.querySelector('.top'), bar = document.querySelector('.bar');
    function onScroll() {
      var max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
      head.classList.toggle('scrolled', scrollY > 8);
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    /* Reveal on scroll, staggered inside grids and timelines */
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll('main > h1, main > h2, main > p, main > table, main > ul, .card, .tl > div')
      .forEach(function (el) {
        if (el.closest('.hero')) return;
        var sibs = el.parentNode.children;
        el.style.transitionDelay = (Array.prototype.indexOf.call(sibs, el) % 6) * 70 + 'ms';
        el.classList.add('rv'); io.observe(el);
      });
  });
})();
