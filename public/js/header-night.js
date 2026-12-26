// The header takes the colours of the section under it: night over anything marked data-night, light elsewhere.
// It is sent in night colours, because every page starts with a night head.
(function () {
  var header = document.querySelector('.site-header');
  var dark = Array.prototype.slice.call(document.querySelectorAll('[data-night]'));
  if (!header) return;
  function set() {
    var h = header.offsetHeight;
    header.classList.toggle('is-night', dark.some(function (d) {
      var b = d.getBoundingClientRect();
      // At the very top the head (or the launch banner above it) starts right under the header.
      return (b.top <= h + 1 || window.scrollY < 4) && b.bottom > h;
    }));
  }
  set();
  window.addEventListener('scroll', set, { passive: true });
  window.addEventListener('resize', set, { passive: true });
})();
