// The homepage scroll story (src/components/home/ChatStory.astro): scrolling plays the picture, scrolling back
// plays it in reverse. An external file because the CSP allows no inline script. The markup is the finished
// picture, so when this does not run (no JavaScript, reduced motion, a very short screen) nothing is missing.
(function () {
  var story = document.querySelector('[data-story]');
  if (!story || !window.matchMedia || !window.CSS || !CSS.supports('height', '1svh')) return;

  var all = function (s) { return Array.prototype.slice.call(story.querySelectorAll(s)); };
  var one = function (s) { return story.querySelector(s); };
  var stage = one('.story-stage');
  var win = one('[data-story-window]');
  var frame = one('[data-story-frame]');
  var head = one('[data-story-head]');
  var chat = one('[data-story-chat]');
  var chatHead = one('[data-story-chathead]');
  var pane = one('[data-story-scroll]');
  var thread = one('[data-story-thread]');
  var msgs = all('[data-story-msg]');
  var steps = all('[data-story-step]');
  var words = all('[data-story-word]');
  var items = all('[data-story-item]').map(function (el) {
    var w = el.getAttribute('data-story-item').split(',');
    return { el: el, from: +w[0], to: +w[1], bottom: 0 };
  });

  // The story runs from 0 to END. Flat stretches between moves are where people read.
  var END = 3.4;
  var STEP_AT = [0, 0.75, 1.28, 2.34];
  var SPOTS = [0.08, 0.92, 0.3, 1, 0]; // where each loose message starts, left (0) to right (1)

  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var tall = window.matchMedia('(min-height: 600px)');
  var phone = window.matchMedia('(max-width: 767px)');
  var live = false, goal = 0, now = 0, last = 0, raf = 0, step = -1, start = [], paneH = 0, size = '';

  function part(t, a, b) { return Math.min(1, Math.max(0, (t - a) / (b - a))); }
  function ease(x) { return x * x * (3 - 2 * x); }

  // Sizes that only change with the window. offset* ignores transforms, so this is safe mid-story.
  function measure() {
    var W = win.clientWidth, H = win.clientHeight, small = phone.matches ? 0.86 : 1;
    start = msgs.map(function (m, i) {
      var list = m.offsetParent, w = m.offsetWidth * small, h = m.offsetHeight * small;
      return {
        x: SPOTS[i] * (W - w) - m.offsetLeft - (list === win ? 0 : list.offsetLeft),
        y: (i / (msgs.length - 1)) * (H - h) - m.offsetTop - (list === win ? 0 : list.offsetTop),
        s: small,
      };
    });
    paneH = pane.clientHeight;
    var top = thread.getBoundingClientRect().top;
    items.forEach(function (it) { it.bottom = it.el.getBoundingClientRect().bottom - top + 16; });
  }

  function draw(t) {
    msgs.forEach(function (m, i) {
      var k = 1 - ease(part(t, 0.3 + i * 0.07, 0.72 + i * 0.07)), p = start[i];
      m.style.transform = 'translate3d(' + p.x * k + 'px,' + p.y * k + 'px,0) scale(' + (1 + (p.s - 1) * k) + ')';
      m.style.setProperty('--loose', k);
    });
    var open = ease(part(t, 0.3, 0.65));
    frame.style.opacity = open;
    head.style.opacity = open;

    var c = ease(part(t, 1.2, 1.36));
    // Wide: the empty pane appears once the last message has landed, then the chat opens in it.
    chat.style.opacity = phone.matches ? (c ? 1 : 0) : ease(part(t, 0.98, 1.1));
    chatHead.style.opacity = phone.matches ? 1 : c;
    chat.style.transform = phone.matches ? 'translate3d(' + (1 - c) * 100 + '%,0,0)' : 'none';

    // The thread scrolls up like a real chat when a new bubble would fall below the pane.
    var up = 0;
    items.forEach(function (it) {
      var k = ease(part(t, it.from, it.to));
      it.el.style.opacity = k;
      it.el.style.transform = 'translate3d(0,' + (1 - k) * 10 + 'px,0)';
      up += (Math.max(up, it.bottom - paneH) - up) * k;
    });
    thread.style.transform = 'translate3d(0,' + -up + 'px,0)';

    var typed = part(t, 1.56, 2.08) * words.length;
    words.forEach(function (w, i) { w.style.opacity = Math.min(1, Math.max(0, typed - i)); });

    var on = 0;
    STEP_AT.forEach(function (at, i) { if (t >= at) on = i; });
    if (on !== step) {
      step = on;
      steps.forEach(function (s, i) { s.classList.toggle('is-on', i === on); });
    }
  }

  function read() {
    var room = story.offsetHeight - stage.offsetHeight;
    var pinned = parseFloat(getComputedStyle(stage).top) || 0;
    goal = part(pinned - story.getBoundingClientRect().top, 0, room) * END;
  }

  function tick(time) {
    raf = 0;
    if (!live) return;
    var dt = last ? time - last : 16;
    last = time;
    now += (goal - now) * (1 - Math.exp(-dt / 110));
    if (Math.abs(goal - now) < 0.001) now = goal;
    draw(now);
    if (now !== goal) raf = requestAnimationFrame(tick); else last = 0;
  }
  function onScroll() {
    if (!live) return;
    read();
    if (!raf && goal !== now) raf = requestAnimationFrame(tick);
  }

  function clear() {
    msgs.concat([frame, head, chat, chatHead, thread], words, items.map(function (i) { return i.el; })).forEach(function (el) {
      el.style.transform = el.style.opacity = '';
      el.style.removeProperty('--loose');
    });
  }

  function setup() {
    var want = !still.matches && tall.matches;
    clear();
    if (want !== live) {
      live = want;
      story.classList.toggle('is-live', live);
      step = -1;
    }
    if (!live) return;
    measure();
    read();
    now = goal;
    draw(now);
  }

  // Phone browsers resize the window when the address bar hides; only a real change is worth a new layout.
  function onResize() {
    var s = win.clientWidth + 'x' + win.clientHeight + tall.matches + still.matches + phone.matches;
    if (s === size) return;
    size = s;
    setup();
    size = win.clientWidth + 'x' + win.clientHeight + tall.matches + still.matches + phone.matches;
  }

  onResize();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  still.addEventListener('change', onResize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (live) setup(); });
})();
