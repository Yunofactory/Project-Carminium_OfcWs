/* ===== Expressive Motion · 官网版 =====
   移植自主程序 web/expressive_motion.js（Project Carminium）：
   阻尼弹簧阶跃响应解析解 → 采样成 CSS linear() 令牌；位移带过冲用 spatial，
   透明度/颜色用 effects（无回弹收口）；退场用 M3 accelerate。
   令牌（阻尼比 ζ + 落定时长 ms）与主程序保持一致：
     spatial  quick 120(ζ.70) / fast 180(ζ.64) / default 230(ζ.70) / slow 300(ζ.74) / enter 270(ζ.90)
     effects  fast 80(ζ.80)  / default 120(ζ.80) / slow 170(ζ.80)
*/
const CURVE_TOL = 0.004;

const TOKEN_DEFS = {
  spatialQuick:   { damping: 0.70, duration: 120 },
  spatialFast:    { damping: 0.64, duration: 180 },
  spatialDefault: { damping: 0.70, duration: 230 },
  spatialSlow:    { damping: 0.74, duration: 300 },
  spatialEnter:   { damping: 0.90, duration: 270 },
  effectsFast:    { damping: 0.80, duration: 80 },
  effectsDefault: { damping: 0.80, duration: 120 },
  effectsSlow:    { damping: 0.80, duration: 170 },
};

// 退场：M3 accelerate（进入加速段甩出），不用弹簧
export const EXIT_EASE = 'cubic-bezier(0.3, 0, 0.8, 0.15)';

/* ── 弹簧求值器 ── */
function stiffnessFor(z, durMs) {
  const D = Math.max(0.04, durMs / 1000);
  z = Number(z) || 0.7;
  let w0;
  if (z < 1 - 1e-4) {
    w0 = Math.log(1 / (Math.sqrt(1 - z * z) * CURVE_TOL)) / (z * D);
  } else if (z > 1 + 1e-4) {
    w0 = Math.log(1 / CURVE_TOL) / ((z - Math.sqrt(z * z - 1)) * D);
  } else {
    let lo = 0.05 / D, hi = 30 / D;
    for (let i = 0; i < 50; i++) {
      const mid = (lo + hi) / 2;
      const val = (1 + mid * D) * Math.exp(-mid * D);
      if (val > CURVE_TOL) lo = mid; else hi = mid;
    }
    w0 = (lo + hi) / 2;
  }
  return w0 * w0;
}

function springSample(tk, t, x0, v0, target) {
  const k = tk.stiffness;
  const z = tk.damping;
  const T = target === undefined ? 1 : target;
  if (t <= 0) return [x0, v0];
  const w0 = Math.sqrt(k);
  const y0 = x0 - T;
  let y, v, e;
  if (z < 1 - 1e-4) {
    const wd = w0 * Math.sqrt(1 - z * z);
    e = Math.exp(-z * w0 * t);
    const A = y0;
    const B = (v0 + z * w0 * y0) / wd;
    const c = Math.cos(wd * t);
    const s = Math.sin(wd * t);
    y = e * (A * c + B * s);
    v = e * (v0 * c - ((z * w0 * v0 + k * y0) / wd) * s);
  } else if (z > 1 + 1e-4) {
    const sp = Math.sqrt(z * z - 1);
    const r1 = -w0 * (z - sp);
    const r2 = -w0 * (z + sp);
    const A2 = (v0 - y0 * r2) / (r1 - r2);
    const B2 = y0 - A2;
    const e1 = Math.exp(r1 * t);
    const e2 = Math.exp(r2 * t);
    y = A2 * e1 + B2 * e2;
    v = A2 * r1 * e1 + B2 * r2 * e2;
  } else {
    e = Math.exp(-w0 * t);
    const Bc = v0 + w0 * y0;
    y = (y0 + Bc * t) * e;
    v = (Bc - w0 * (y0 + Bc * t)) * e;
  }
  return [T + y, v];
}

function trimNum(v) {
  const s = (Math.round(v * 10000) / 10000).toString();
  return s === '-0' ? '0' : s;
}

function buildLinear(tk, durMs) {
  const durS = durMs / 1000;
  const n = Math.min(40, Math.max(14, Math.round(durMs / 8)));
  const parts = ['0'];
  for (let i = 1; i < n; i++) {
    const u = i / n;
    const x = springSample(tk, u * durS, 0, 0, 1)[0];
    parts.push(trimNum(x) + ' ' + (u * 100).toFixed(2) + '%');
  }
  parts.push('1');
  return 'linear(' + parts.join(', ') + ')';
}

function timing(token) {
  const def = TOKEN_DEFS[token] || TOKEN_DEFS.spatialDefault;
  const k = stiffnessFor(def.damping, def.duration);
  const tk = { stiffness: k, damping: def.damping };
  return { duration: def.duration, easing: buildLinear(tk, def.duration) };
}

export function scaledTiming(damping, duration) {
  const k = stiffnessFor(damping, duration);
  return { duration, easing: buildLinear({ stiffness: k, damping }, duration) };
}

export function isReduced() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/* ── 把弹簧令牌写到 :root（供 CSS transition / animation 使用） ── */
function syncCssTokens() {
  const s = document.documentElement.style;
  const tokens = {};
  for (const name of Object.keys(TOKEN_DEFS)) {
    const t = timing(name);
    tokens[name] = t;
    const short = t.duration + 'ms ' + t.easing;
    s.setProperty('--motion-' + name.replace(/([A-Z])/g, '-$1').toLowerCase(), short);
    s.setProperty('--motion-' + name.replace(/([A-Z])/g, '-$1').toLowerCase() + '-ease', t.easing);
    s.setProperty('--motion-' + name.replace(/([A-Z])/g, '-$1').toLowerCase() + '-dur', t.duration + 'ms');
  }
  s.setProperty('--ease-accel', EXIT_EASE);
  return tokens;
}

const TOKENS = syncCssTokens();

/* ── WAAPI 弹簧动画辅助 ── */
function animateSpring(el, frames, opts = {}) {
  if (!el || typeof el.animate !== 'function' || isReduced()) return null;
  const token = opts.token || 'spatialFast';
  const t = TOKENS[token] || TOKENS.spatialFast;
  const timingOpts = {
    duration: opts.duration !== undefined ? opts.duration : t.duration,
    easing: opts.easing || (opts.duration !== undefined ? scaledTiming(TOKEN_DEFS[token]?.damping ?? 0.7, opts.duration).easing : t.easing),
    fill: opts.fill || 'backwards',
  };
  if (opts.delay) timingOpts.delay = opts.delay;
  try {
    return el.animate(frames, timingOpts);
  } catch (e) {
    return null;
  }
}

/* 入场：同主程序 EM.enter —— 起点压深（默认 scale .86 + 位移），让过冲可见 */
export function enter(el, opts = {}) {
  if (!el) return null;
  const dy = opts.y ?? 14;
  const dx = opts.x ?? 0;
  const sc = opts.scale ?? 0.86;
  return animateSpring(el, [
    { opacity: 0, transform: `translate3d(${dx}px,${dy}px,0) scale(${sc})` },
    { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' },
  ], { token: opts.token || 'spatialFast', delay: opts.delay || 0, fill: 'backwards' });
}

/* 退场：同主程序 EM.exit —— accelerate 曲线，≤140ms */
export function exit(el, opts = {}) {
  if (!el || typeof el.animate !== 'function' || isReduced()) return null;
  const dy = opts.y ?? 0;
  const dx = opts.x ?? 0;
  const sc = opts.scale ?? 0.92;
  try {
    return el.animate([
      { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' },
      { opacity: 0, transform: `translate3d(${dx}px,${dy}px,0) scale(${sc})` },
    ], { duration: opts.duration || 140, easing: EXIT_EASE, fill: 'forwards' });
  } catch (e) {
    return null;
  }
}

/* 滚动进入视口时的位移上浮：起点压深一点，spatial 弹簧带回弹 */
export function revealOnScroll(selector = '[data-reveal]') {
  if (isReduced()) {
    document.querySelectorAll(selector).forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      io.unobserve(el);
      const type = el.dataset.reveal || 'up';
      const delay = Number(el.dataset.revealDelay || 0);
      if (type === 'scale') {
        animateSpring(el, [
          { opacity: 0, transform: 'scale(0.92)' },
          { opacity: 1, transform: 'scale(1)' },
        ], { token: 'spatialEnter', delay, fill: 'backwards' });
      } else if (type === 'fade') {
        animateSpring(el, [
          { opacity: 0 },
          { opacity: 1 },
        ], { token: 'effectsSlow', delay, fill: 'backwards' });
      } else {
        animateSpring(el, [
          { opacity: 0, transform: 'translate3d(0,18px,0) scale(0.985)' },
          { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' },
        ], { token: 'spatialDefault', delay, fill: 'backwards' });
      }
      el.classList.add('is-in');
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll(selector).forEach((el) => io.observe(el));
}

/* 首屏 Hero 入场：按主程序节奏，标题/副标题/按钮依次上浮，插画用低过冲 enter 弹簧 */
export function heroIntro() {
  if (isReduced()) return;
  const q = (s) => document.querySelector(s);
  const title = q('.hero__title');
  const sub = q('.hero__sub');
  const actions = q('.hero__actions');
  const support = q('.hero__support');
  const art = q('.hero__art');

  if (title) {
    animateSpring(title, [
      { opacity: 0, transform: 'translate3d(0,26px,0) scale(0.97)' },
      { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' },
    ], { token: 'spatialFast', delay: 60 });
  }
  if (sub) {
    animateSpring(sub, [
      { opacity: 0, transform: 'translate3d(0,18px,0)' },
      { opacity: 1, transform: 'translate3d(0,0,0)' },
    ], { token: 'spatialDefault', delay: 150 });
  }
  if (actions) {
    animateSpring(actions, [
      { opacity: 0, transform: 'translate3d(0,16px,0)' },
      { opacity: 1, transform: 'translate3d(0,0,0)' },
    ], { token: 'spatialDefault', delay: 220 });
  }
  if (support) {
    animateSpring(support, [
      { opacity: 0, transform: 'translate3d(0,12px,0)' },
      { opacity: 1, transform: 'translate3d(0,0,0)' },
    ], { token: 'spatialDefault', delay: 280 });
  }
  if (art) {
    // 大块插画：低过冲 enter 弹簧（ζ.90），避免 100% 位移/大幅缩放过冲露缝
    animateSpring(art, [
      { opacity: 0, transform: 'scale(0.94)' },
      { opacity: 1, transform: 'scale(1)' },
    ], { token: 'spatialEnter', delay: 80 });
  }
}

export const EM = { TOKENS, timing, scaledTiming, animateSpring, enter, exit, isReduced };
