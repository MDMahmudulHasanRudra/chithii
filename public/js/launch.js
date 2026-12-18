// Grand launch on the homepage: the countdown in the banner and the popup, and the switch to "We're open" at the
// launch moment (data-launch-at, from src/config/site.ts). An external file because the CSP allows no inline
// script. Without it, the banner still states the launch date and the popup stays closed.
//
// Preview: ?launch=open shows the grand-opening version now; ?launch=popup opens the popup on every visit.
(function () {
  var root = document.documentElement;
  var source = document.querySelector('[data-launch-at]');
  if (!source) return;
  var launchAt = Date.parse(source.getAttribute('data-launch-at'));
  if (!isFinite(launchAt)) return;

  var params = new URLSearchParams(location.search);
  var preview = params.get('launch');
  var forceOpen = preview === 'open';
  var forcePopup = preview === 'popup' || forceOpen;
  root.classList.add('js-launch');

  var dialog = document.getElementById('launch-dialog');
  var digits = Array.prototype.slice.call(document.querySelectorAll('[data-unit]'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer = null;

  function isOpen() {
    return forceOpen || Date.now() >= launchAt;
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function tick() {
    if (isOpen()) {
      root.classList.add('launch-open');
      if (timer) clearInterval(timer);
      timer = null;
      return;
    }
    var left = Math.max(0, launchAt - Date.now());
    var values = {
      d: Math.floor(left / 86400000),
      h: Math.floor(left / 3600000) % 24,
      m: Math.floor(left / 60000) % 60,
      s: Math.floor(left / 1000) % 60,
    };
    digits.forEach(function (el) {
      var next = el.getAttribute('data-unit') === 'd' ? String(values.d) : pad(values[el.getAttribute('data-unit')]);
      if (el.textContent !== next) {
        el.textContent = next;
        if (!reduceMotion) {
          el.classList.remove('tick');
          void el.offsetWidth; // restart the animation
          el.classList.add('tick');
        }
      }
    });
  }

  tick();
  if (!isOpen()) {
    // Start on the next whole second so the seconds change together everywhere on the page.
    setTimeout(function () {
      tick();
      timer = setInterval(tick, 1000);
    }, 1000 - (Date.now() % 1000));
  }

  // ---- The popup ---------------------------------------------------------------------------------------
  if (!dialog || typeof dialog.showModal !== 'function') return;

  // Once before the launch, and once more after it (a new "phase" key), so it never nags.
  var phase = isOpen() ? 'open' : 'soon';
  var KEY = 'chithii-launch-popup';
  function seen() {
    try {
      return localStorage.getItem(KEY) === phase;
    } catch (e) {
      return false;
    }
  }
  function remember() {
    try {
      localStorage.setItem(KEY, phase);
    } catch (e) {}
  }

  function close() {
    if (dialog.open) dialog.close();
  }
  dialog.addEventListener('close', remember);
  Array.prototype.forEach.call(dialog.querySelectorAll('[data-launch-close]'), function (b) {
    b.addEventListener('click', close);
  });
  // A click on the dimmed area around the card closes it (the <dialog> element itself is that area).
  dialog.addEventListener('click', function (e) {
    if (e.target !== dialog) return;
    var r = dialog.getBoundingClientRect();
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    var card = dialog.firstElementChild && dialog.firstElementChild.getBoundingClientRect();
    if (!inside || !card || e.clientY > card.bottom || e.clientY < card.top) close();
  });

  function show() {
    if (dialog.open || shown) return;
    shown = true;
    window.removeEventListener('scroll', onScroll);
    clearTimeout(later);
    dialog.showModal();
    // Start reading at the heading rather than on a button, so nothing is pressed by accident.
    var title = document.getElementById('launch-title');
    if (title) title.focus({ preventScroll: true });
  }
  // Not on arrival: a popup that covers the page as it opens gets in the way of reading (and Google counts it
  // against pages visitors reach from search). It waits until the visitor has read half the page, or 20 seconds.
  function onScroll() {
    var doc = document.documentElement;
    if (window.scrollY + window.innerHeight >= doc.scrollHeight * 0.5) show();
  }
  var shown = false;
  var later = null;
  if (forcePopup) {
    setTimeout(show, 600);
  } else if (!seen()) {
    later = setTimeout(show, 20000);
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
