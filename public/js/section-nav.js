// The section bar on /features: marks the area being read (aria-current) and, when the bar scrolls sideways
// on a phone, keeps that item in view. An external file because the CSP allows no inline script. Without it
// the bar still works as plain links.
(function () {
  var list = document.querySelector('[data-section-nav]');
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-nav-section]'));
  if (!list || !sections.length || !('IntersectionObserver' in window)) return;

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
    var left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }

  // A section counts as "being read" when it crosses a line just below the sticky header and bar.
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) mark(e.target.id);
      });
    },
    { rootMargin: '-140px 0px -60% 0px', threshold: 0 },
  );
  sections.forEach(function (s) {
    observer.observe(s);
  });
})();
