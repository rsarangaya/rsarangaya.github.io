var motionOK = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
var finePointer = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

// Reveal-on-scroll animation, staggered within each batch that enters together
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    var batch = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
    batch.sort(function (a, b) {
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      return (ra.top - rb.top) || (ra.left - rb.left);
    });
    batch.forEach(function (el, i) {
      if (!el.classList.contains('in')) el.style.setProperty('--d', (i * 0.09).toFixed(2) + 's');
      el.classList.add('in');
      io.unobserve(el);
      if (el.querySelector('.stats')) countUp(el);
    });
  }, { threshold: 0.08 });
  function start() { items.forEach(function (el) { io.observe(el); }); }
  // While the intro explosion covers the page, hold reveals so they play when the page appears
  if (motionOK && document.documentElement.classList.contains('intro-pending')) {
    window.addEventListener('fx-revealed', function () { setTimeout(start, 250); }, { once: true });
    setTimeout(start, 6000);
  } else start();
})();

// Stats strip: count up from zero when it comes into view
function countUp(scope) {
  scope.querySelectorAll('.stat strong').forEach(function (el, i) {
    var m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m || el.dataset.counted) return;
    el.dataset.counted = '1';
    if (!motionOK) return;
    var target = +m[1], suffix = m[2], dur = 1300, t0 = null, delay = 150 + i * 120;
    el.textContent = '0' + suffix;
    setTimeout(function () {
      requestAnimationFrame(function step(now) {
        if (t0 === null) t0 = now;
        var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(target * e) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.classList.add('pop');
      });
    }, delay);
  });
}

// Hero entrance: waits for the intro explosion when it is playing
(function () {
  var hero = document.querySelector('.hero');
  if (!hero) return;
  function go() { hero.classList.add('hero-go'); }
  if (motionOK && document.documentElement.classList.contains('intro-pending')) {
    window.addEventListener('fx-revealed', go, { once: true });
    setTimeout(go, 6000);
  } else go();
})();

// Scroll progress bar
(function () {
  if (!motionOK) return;
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  var queued = false;
  function update() {
    queued = false;
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
  }
  addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update, { passive: true });
  update();
})();

// Cards: 3D tilt toward the pointer + spotlight glow; buttons: magnetic pull + click ripple
(function () {
  if (!motionOK) return;

  if (finePointer) {
    document.querySelectorAll('.card, .avatar-wrap').forEach(function (el) {
      var raf = 0, ev = null, max = el.classList.contains('avatar-wrap') ? 10 : 7;
      function apply() {
        raf = 0;
        var r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        el.style.setProperty('--rx', ((0.5 - y) * max).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - 0.5) * max).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      }
      el.addEventListener('pointermove', function (e) { ev = e; if (!raf) raf = requestAnimationFrame(apply); });
      el.addEventListener('pointerleave', function () {
        if (raf) cancelAnimationFrame(raf), raf = 0;
        el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
    });

    document.querySelectorAll('.btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px');
        b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
    });
  }

  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.btn, .filter, .project-links a');
    if (!b) return;
    var r = b.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2.2;
    var s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (e.clientX - r.left - size / 2) + 'px;top:' + (e.clientY - r.top - size / 2) + 'px;';
    b.appendChild(s);
    setTimeout(function () { s.remove(); }, 650);
  });
})();

// Project filters (projects page)
(function () {
  var buttons = document.querySelectorAll('.filter');
  if (!buttons.length) return;
  var cards = document.querySelectorAll('.project-card');

  buttons.forEach(function (btn) {
    var f = btn.dataset.filter;
    var n = f === 'all' ? cards.length
      : Array.prototype.filter.call(cards, function (c) { return c.dataset.category === f; }).length;
    var count = document.createElement('span');
    count.className = 'count';
    count.textContent = n;
    btn.appendChild(count);

    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      var shown = 0;
      cards.forEach(function (c) {
        var hide = f !== 'all' && c.dataset.category !== f;
        c.classList.toggle('hidden', hide);
        if (!hide && motionOK && c.animate && shown < 12) {
          c.animate([
            { opacity: 0, transform: 'translateY(26px) scale(.94)', filter: 'blur(6px)' },
            { opacity: 1, transform: 'none', filter: 'none' }
          ], { duration: 520, delay: shown * 45, easing: 'cubic-bezier(.16,1.3,.3,1)', fill: 'backwards' });
          shown++;
        }
      });
    });
  });
})();

// Footer year
document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
