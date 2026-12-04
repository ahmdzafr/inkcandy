/* Sitewide cursor effects — extracted from cursor.html (owner's code), made the
   site default. Verbatim except two functional adaptations, marked ADAPT:
   1. dark detection reads data-mode (the site's key) with data-theme fallback;
   2. a MutationObserver repaints the dot field when the shell toggles mode.
   Playground-only UI (sliders, copy, theme button) was left behind.
   Gating is unchanged: runs only on hover-capable devices, off under
   prefers-reduced-motion.
   The ambient dot field and the two glow blobs remain. */

// ---------- shared loop: runs only while something is moving ----------
let raf = 0, last = 0;
const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
// Frame-rate independent version of "x += (t - x) * a" (a was tuned at 60 fps).
const ease = (a, dt) => 1 - Math.pow(1 - a, dt);
let mx = -1e5, my = -1e5; // cursor, client coords

// ---------- ambient dot field ----------
function createAmbient() {
  const canvas = document.querySelector('#ambient-dots'), ctx = canvas.getContext('2d'),
        glow = document.querySelector('#ambient-glow'), warm = document.querySelector('#ambient-warm');
  const BUCKETS = 8; // dots are batched into a few fill calls by brightness
  let w = 0, h = 0, n = 0, hx, hy, x, y, vx, vy, bucket = [], waves = [],
      gx = 0, gy = 0, wx = 0, wy = 0, alpha = 0, active = false, started = false, lastWave = -1000;
  let enabled = window.MCX_LOOK?.get().ambient === true;
  for (let b = 0; b < BUCKETS; b++) bucket.push([]);

  function draw(feelOf) {
    // ADAPT: data-mode is the site's theme key; data-theme kept for the playground.
    const dark = (document.documentElement.dataset.mode || document.documentElement.dataset.theme) === 'dark';
    for (const b of bucket) b.length = 0;
    for (let i = 0; i < n; i++) bucket[feelOf ? Math.min(BUCKETS - 1, Math.round(feelOf[i] * (BUCKETS - 1))) : 0].push(i);
    ctx.clearRect(0, 0, w, h);
    for (let b = 0; b < BUCKETS; b++) {
      const list = bucket[b]; if (!list.length) continue;
      const feel = b / (BUCKETS - 1), r = .85 + feel * 1.05;
      ctx.fillStyle = dark ? `rgba(223,235,226,${.2 + feel * .42})` : `rgba(32,35,31,${.15 + feel * .36})`;
      ctx.beginPath();
      for (const i of list) { ctx.moveTo(x[i] + r, y[i]); ctx.arc(x[i], y[i], r, 0, 6.2832); }
      ctx.fill();
    }
  }

  let feel;
  // Returns true while the field still has motion to show.
  function step(dt) {
    const now = performance.now();
    waves = waves.filter(p => now - p.t < 2100);
    const kSpring = .05 * dt, damp = Math.pow(.7, dt);
    let moving = false;
    for (let i = 0; i < n; i++) {
      const dx = hx[i] - mx, dy = hy[i] - my, dist = Math.hypot(dx, dy);
      const near = active ? Math.max(0, 1 - dist / 245) : 0, touch = near * near, push = 14 * touch;
      let ox = 0, oy = 0, energy = 0;
      if (touch && dist) {
        ox = dx / dist * push + Math.sin(now * .013 + hx[i] * .045 + hy[i] * .02) * 2.1 * touch;
        oy = dy / dist * push + Math.cos(now * .011 + hy[i] * .04 - hx[i] * .02) * 2.1 * touch;
      }
      for (const p of waves) {
        const a = now - p.t, rx = hx[i] - p.x, ry = hy[i] - p.y, rd = Math.hypot(rx, ry), front = a * .24;
        const d = (rd - front) / 38; if (d > 4 || d < -4) continue; // outside the ring: negligible
        const wave = Math.exp(-d * d) * Math.exp(-a / 900) * 4;
        if (rd) { ox += rx / rd * wave; oy += ry / rd * wave; }
        energy += wave;
      }
      vx[i] = (vx[i] + (hx[i] + ox - x[i]) * kSpring) * damp;
      vy[i] = (vy[i] + (hy[i] + oy - y[i]) * kSpring) * damp;
      x[i] += vx[i] * dt; y[i] += vy[i] * dt;
      if (Math.abs(vx[i]) + Math.abs(vy[i]) > .01 || Math.abs(x[i] - hx[i]) + Math.abs(y[i] - hy[i]) > .05) moving = true;
      feel[i] = Math.min(1, touch + energy * .2);
    }
    if (!moving && !waves.length && !active) { x.set(hx); y.set(hy); feel.fill(0); }
    draw(feel);
    return moving || waves.length > 0 || active;
  }

  function resize() {
    w = innerWidth; h = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const spacing = Math.max(28, Math.ceil(Math.sqrt(w * h / 1400))), px = [], py = [];
    for (let yy = spacing / 2; yy < h; yy += spacing) for (let xx = spacing / 2; xx < w; xx += spacing) { px.push(xx); py.push(yy); }
    n = px.length; hx = Float32Array.from(px); hy = Float32Array.from(py);
    x = Float32Array.from(px); y = Float32Array.from(py); vx = new Float32Array(n); vy = new Float32Array(n); feel = new Float32Array(n);
    waves = []; draw(null); if (started) wake();
  }
  resize();
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(resize, 120); }, { passive: true });

  return {
    repaint() { draw(started ? feel : null); },
    start() {
      started = true; gx = wx = innerWidth / 2; gy = wy = innerHeight / 2;
      addEventListener('mousemove', e => {
        if (!enabled) return;
        const moved = Math.hypot(e.clientX - mx, e.clientY - my); mx = e.clientX; my = e.clientY;
        const now = performance.now();
        if ((!active || moved > 3) && now - lastWave > 90) { waves.push({ x: mx, y: my, t: now }); if (waves.length > 10) waves.shift(); lastWave = now; }
        active = true; wake();
      }, { passive: true });
      document.documentElement.addEventListener('mouseleave', () => { active = false; wake(); });
      addEventListener('blur', () => { active = false; wake(); });
    },
    tick(dt) {
      if (!started || !enabled) return false;
      const busy = step(dt);
      gx += (mx - gx) * ease(.045, dt); gy += (my - gy) * ease(.045, dt);
      wx += (mx - wx) * ease(.18, dt); wy += (my - wy) * ease(.18, dt);
      alpha += ((active ? 1 : 0) - alpha) * ease(.035, dt);
      glow.style.transform = `translate3d(${gx - 325}px,${gy - 325}px,0)`;
      warm.style.transform = `translate3d(${wx - 115}px,${wy - 115}px,0)`;
      glow.style.opacity = warm.style.opacity = alpha.toFixed(3);
      return busy || alpha > .004 || Math.abs(mx - gx) + Math.abs(my - gy) > .5;
    },
    setEnabled(value) { enabled = value === true; if (!enabled) {active=false; alpha=0;waves=[];ctx.clearRect(0,0,w,h);glow.style.opacity=warm.style.opacity='0';} if (started && enabled) wake(); }
  };
}
const ambient = createAmbient();
document.addEventListener('mcx:look', e => ambient.setEnabled(e.detail?.ambient === true));

// ---------- ambient motion loop ----------
function frame(now) {
  raf = 0;
  const dt = last ? Math.min(now - last, 64) / 16.667 : 1; last = now;
  if (ambient.tick(dt)) raf = requestAnimationFrame(frame); else last = 0;
}

const motionOK = matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionOK && window.MCX_LOOK?.get().ambient === true) {
  ambient.start();
  wake();
}

// ADAPT: repaint the dot field when the shell toggles data-mode / data-theme.
new MutationObserver(() => ambient.repaint()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'data-theme'] });

// Tuning handle for the ambient field.
window.MCX_CURSOR = { ambient, repaint: () => ambient.repaint() };
