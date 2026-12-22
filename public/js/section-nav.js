// The section bar on /features: marks the area being read (aria-current), keeps that item in view when the
// bar scrolls sideways on a phone, and fades only the edge that has more to scroll (data-fade). An external
// file because the CSP allows no inline script. Without it the bar still works as plain links.
(function () {
  var list = document.querySelector('[data-section-nav]');
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-nav-section]'));
  if (!list || !sections.length) return;

  // Faded edges: 'start', 'end', 'both' or 'none', from where the bar is scrolled to.
  function fade() {
    var max = list.scrollWidth - list.clientWidth;
    var x = list.scrollLeft;
    var start = x > 2;
    var end = max - x > 2;
    list.setAttribute('data-fade', start && end ? 'both' : start ? 'start' : end ? 'end' : 'none');
  }
  fade();
  list.addEventListener('scroll', fade, { passive: true });
  window.addEventListener('resize', fade, { passive: true });

  if (!('IntersectionObserver' in window)) return;

  var links = {};
  Array.prototype.forEach.call(list.querySelectorAll('a[href^="#"]'), function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  var current = null;

  function mark(id) {
    if (id === current || !links[id]) return;
    if (current && links[current]) links[current].removeAttribute('aria-current');
    current = id;
    var link = links[id];
    link.setAttribute('aria-current', 'true');
    // Scroll only the bar, never the page.
    if (list.scrollWidth > list.clientWidth) {
      var left = link.offsetLeft - list.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
      var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      list.scrollTo({ left: Math.max(0, left), behavior: smooth ? 'smooth' : 'auto' });
    }
  }

  // A section counts as "being read" when it crosses a line just below the sticky header and this bar.
  var bar = list.closest('nav') || list;
  var top = Math.round(bar.getBoundingClientRect().height + (parseFloat(getComputedStyle(bar).top) || 72) + 8);
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) mark(e.target.id);
      });
    },
    { rootMargin: '-' + top + 'px 0px -55% 0px', threshold: 0 },
  );
  sections.forEach(function (s) {
    observer.observe(s);
  });
})();
