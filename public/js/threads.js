// The homepage hero (src/pages/index.astro, .hero): threads of light run from the five channels into the one
// inbox, with a bright bead for each message on its way. WebGL2, no library, no inline code (strict CSP).
// Decoration only: without WebGL2 the hero stands on its plain night ground. Reduced motion gets one still frame.
// It also straightens the tilted inbox as the page scrolls, and gives the header the colours of the section under it (night over [data-night]).
(function () {
  var hero = document.querySelector('[data-threads]');
  if (!hero) return;
  var canvas = hero.querySelector('[data-threads-canvas]');
  var quiet = hero.querySelector('[data-threads-quiet]');
  var win = hero.querySelector('[data-threads-window]');
  var button = hero.querySelector('[data-threads-pause]');
  var nodes = Array.prototype.slice.call(hero.querySelectorAll('[data-threads-node]'));
  var header = document.querySelector('.site-header');
  var dark = Array.prototype.slice.call(document.querySelectorAll('[data-night]'));
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---- Header and the inbox's tilt ----
  function onScroll() {
    var box = hero.getBoundingClientRect();
    if (header) header.classList.toggle('is-night', window.scrollY < 4 || dark.some(function (d) {
      var b = d.getBoundingClientRect();
      return b.top <= header.offsetHeight && b.bottom > header.offsetHeight;
    }));
    if (still.matches) { win.style.transform = ''; return; }
    var far = window.innerWidth < 768 ? 7 : 13;
    var k = Math.min(1, Math.max(0, -(box.top - 72) / (window.innerHeight * 0.55)));
    win.style.transform = k < 1 ? 'perspective(1800px) rotateX(' + (far * (1 - k)).toFixed(2) + 'deg)' : '';
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- The threads ----
  var gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;

  var COLOURS = { whatsapp: [0.27, 0.95, 0.5], messenger: [0.36, 0.6, 1], instagram: [1, 0.42, 0.6], telegram: [0.32, 0.78, 1], 'website-chat': [1, 0.82, 0.48] };
  var IN = 34, OUT = 74, SEG = 56;

  var VERT = '#version 300 es\nprecision highp float;' +
    'layout(location=0) in vec2 a;layout(location=1) in vec4 p01;layout(location=2) in vec4 p23;layout(location=3) in vec4 col;layout(location=4) in vec4 seed;' +
    'uniform vec2 res;uniform float time,grow,wide;out float v,t0;out vec4 c;out vec2 at;out vec2 s;' +
    'vec2 at3(float t){float u=1.-t;vec2 p=u*u*u*p01.xy+3.*u*u*t*p01.zw+3.*u*t*t*p23.xy+t*t*t*p23.zw;' +
    // The ends stay fixed (a channel, the inbox); the middle breathes.
    'float w=sin(3.1416*t);vec2 d=normalize(p23.zw-p01.xy+.001);' +
    'return p+vec2(-d.y,d.x)*w*(sin(t*(2.+3.*seed.y)+seed.x*6.28-time*(.25+.35*seed.z))*(4.+13.*seed.y));}' +
    'void main(){float t=a.x*grow;vec2 p=at3(t),q=at3(t+.012);vec2 n=normalize(q-p);n=vec2(-n.y,n.x);' +
    'float w=wide>0.?wide:(.75+1.1*seed.w);p+=n*a.y*w;v=a.y;t0=a.x*grow;c=col;at=p;s=seed.xz;' +
    'gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);}';
  var FRAG = '#version 300 es\nprecision highp float;in float v,t0;in vec4 c;in vec2 at;in vec2 s;uniform float time,wide,grow;uniform vec4 box;out vec4 o;' +
    'void main(){float body=exp(-v*v*2.6);' +
    // col.a > 0: from the edge of the screen to a channel; < 0: from the channel to the inbox.
    'float out1=step(c.a,0.);float a=abs(c.a);' +
    'float along=mix(smoothstep(0.,1.,t0)*.75,mix(1.,.42,smoothstep(0.,.35,t0))+.75*smoothstep(.82,1.,t0),out1);' +
    'float tip=smoothstep(grow,grow-.08,t0)*step(grow,.999)+step(.999,grow);' +
    'float pos=fract(time*(.05+.07*s.y)+s.x);float d=(t0-pos);float bead=step(.62,fract(s.x*7.3))*(exp(-d*d*9000.)*3.2+exp(-max(-d,0.)*26.)*step(d,0.)*.9);' +
    // Quiet behind the words.
    'vec2 g=max(abs(at-box.xy)-box.zw,0.);float q=mix(.1,1.,smoothstep(0.,110.,length(g)));' +
    'vec3 hue=mix(c.rgb,vec3(1.),clamp(bead*.35,0.,.8)+.25*smoothstep(.9,1.,t0)*out1);' +
    'float k=wide>0.?.05*(1.+bead*.5):.62*(1.+bead);o=vec4(hue*body*a*along*tip*q*k,1.);}';
  var BG_V = '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;gl_Position=vec4(p,0.,1.);}';
  // The night ground, with a pool of teal light where the inbox stands. A little noise stops banding.
  var BG_F = '#version 300 es\nprecision highp float;uniform vec2 res,land;uniform float dpr;out vec4 o;' +
    'void main(){vec2 p=vec2(gl_FragCoord.x/dpr,res.y-gl_FragCoord.y/dpr);vec2 d=(p-land)/vec2(res.x*.62,res.y*.6);float g=exp(-dot(d,d)*2.2)*smoothstep(res.y,res.y-220.,p.y);' +
    'float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;' +
    'o=vec4(mix(vec3(.0275,.1686,.1412),vec3(.06,.40,.33),g*.62)+n/255.,1.);}';

  function program(v, f) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (x) {
      var s = gl.createShader(x[0]);
      gl.shaderSource(s, x[1]);
      gl.compileShader(s);
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    var u = {};
    for (var i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
      var name = gl.getActiveUniform(p, i).name;
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p: p, u: u };
  }
  var lines = program(VERT, FRAG), ground = program(BG_V, BG_F);
  if (!lines || !ground) return;

  var strip = [];
  for (var i = 0; i <= SEG; i++) strip.push(i / SEG, -1.6, i / SEG, 1.6);
  var vao = gl.createVertexArray(), empty = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(strip), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  var data = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, data);
  for (var k = 1; k < 5; k++) {
    gl.enableVertexAttribArray(k);
    gl.vertexAttribPointer(k, 4, gl.FLOAT, false, 64, (k - 1) * 16);
    gl.vertexAttribDivisor(k, 1);
  }

  var W = 0, H = 0, dpr = 1, maxDpr = 1.5, count = 0, box = [0, 0, 0, 0], land = [0, 0], key = '';

  // Where everything stands comes from the page itself, so the threads always meet the logos and the inbox.
  function layout() {
    var o = hero.getBoundingClientRect(), tilt = win.style.transform;
    win.style.transform = 'none';
    var w = win.getBoundingClientRect(), q = quiet.getBoundingClientRect();
    win.style.transform = tilt;
    var top = w.top - o.top, left = w.left - o.left, wide = window.innerWidth >= 1280;
    W = Math.round(o.width);
    H = Math.round(top + Math.min(w.height, 340));
    dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    canvas.style.height = H + 'px';
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    // The words' own width, not the column's: a little is allowed under the empty corners.
    box = [q.left - o.left + q.width / 2, q.top - o.top + q.height / 2 + 24, q.width / 2 - (wide ? 40 : 0), q.height / 2 - 24];
    land = [left + w.width / 2, top];

    var rnd = 7, r = function () { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; };
    var out = [];
    nodes.forEach(function (n, ni) {
      var b = n.getBoundingClientRect(), x = b.left - o.left + b.width / 2, y = b.top - o.top + b.height / 2;
      var c = COLOURS[n.getAttribute('data-threads-node')] || [0.56, 0.94, 0.82];
      var side = x < W / 2 ? -1 : 1, i, j, tx;
      for (i = 0; i < IN; i++) {
        j = (i + r()) / IN - 0.5;
        if (wide) {
          var ex = side < 0 ? -30 : W + 30;
          out.push(ex, y + j * 420, x + (ex - x) * 0.55, y + j * 300, x + (ex - x) * 0.3, y + j * 20, x, y);
        } else {
          // Small screens: down from the sides, past the words, into the row of logos.
          var sx = (ni < 2 || (ni === 2 && i % 2)) ? -20 : W + 20;
          out.push(sx, y - 420 * r() - 60, sx, y - 40, x, y - 90, x, y);
        }
        out.push(c[0], c[1], c[2], 0.55, r(), r(), r(), r());
      }
      for (i = 0; i < OUT; i++) {
        j = (i + r()) / OUT;
        // Each channel lands across the whole inbox, a little more on its own side.
        tx = left + 16 + (w.width - 32) * (wide ? Math.pow(j, side < 0 ? 1.7 : 0.6) : j);
        if (wide) out.push(x, y, x - side * 90, y + (top - y) * 0.5, tx + side * 24, top - 90 - 110 * r(), tx, top + 2);
        else out.push(x, y, x, y + (top - y) * 0.6, tx, top - (top - y) * 0.5, tx, top + 2);
        out.push(c[0], c[1], c[2], -(0.4 + 0.5 * r()), r(), r(), r(), r());
      }
    });
    count = out.length / 16;
    gl.bindBuffer(gl.ARRAY_BUFFER, data);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.STATIC_DRAW);
  }

  function frame(time, grow) {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.disable(gl.BLEND);
    gl.useProgram(ground.p);
    gl.bindVertexArray(empty);
    gl.uniform2f(ground.u.res, W, H);
    gl.uniform2f(ground.u.land, land[0], land[1]);
    gl.uniform1f(ground.u.dpr, canvas.width / W);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR); // "screen": overlaps glow without burning out
    gl.useProgram(lines.p);
    gl.bindVertexArray(vao);
    gl.uniform2f(lines.u.res, W, H);
    gl.uniform1f(lines.u.time, time);
    gl.uniform1f(lines.u.grow, grow);
    gl.uniform4f(lines.u.box, box[0], box[1], box[2], box[3]);
    [9, 0].forEach(function (w) { // a wide faint pass is the glow, then the thread itself
      gl.uniform1f(lines.u.wide, w);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, count);
    });
  }

  var raf = 0, clock = 0, last = 0, seen = true, paused = false, slow = 0;
  function ease(x) { return 1 - Math.pow(1 - x, 3); }
  function tick(now) {
    raf = 0;
    var dt = last ? now - last : 16;
    last = now;
    clock += Math.min(dt, 100) / 1000;
    // A machine that cannot keep up gets fewer pixels, then a still picture.
    if (dt > 40 && dt < 400) slow++; else if (slow > 0) slow -= 0.25;
    if (slow > 24) {
      slow = 0;
      if (maxDpr > 1) { maxDpr = 1; layout(); } else { frame(clock, 1); setPaused(true); return; }
    }
    frame(clock + 4, ease(Math.min(1, clock / 2.2)));
    run();
  }
  function run() {
    if (!raf && seen && !paused && !document.hidden && !still.matches) raf = requestAnimationFrame(tick);
    if (!raf) last = 0;
  }
  function setPaused(p) {
    paused = p;
    button.setAttribute('aria-pressed', String(p));
    button.setAttribute('aria-label', p ? 'Play the moving background' : 'Pause the moving background');
    run();
  }
  function relayout() {
    var k2 = hero.offsetWidth + 'x' + win.offsetTop + 'x' + quiet.offsetHeight;
    if (k2 === key) return;
    key = k2;
    layout();
    frame(clock + 4, still.matches || clock > 2.2 ? 1 : ease(clock / 2.2));
  }

  relayout();
  canvas.classList.add('is-on');
  button.hidden = still.matches;
  button.addEventListener('click', function () { setPaused(!paused); });
  window.addEventListener('resize', relayout, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  document.addEventListener('visibilitychange', run);
  still.addEventListener('change', function () { button.hidden = still.matches; onScroll(); key = ''; relayout(); run(); });
  canvas.addEventListener('webglcontextlost', function () { paused = true; canvas.classList.remove('is-on'); button.hidden = true; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(); }).observe(canvas);
  }
  run();
})();
