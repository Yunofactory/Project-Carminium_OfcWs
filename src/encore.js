// ===== 官网彩蛋：隐藏曲目 Encore =====
// 触发：点击 hero 插画里的播放花形，或键盘依次键入 carminium / encore。
// 表现：彩纸粒子 + 右下角「隐藏曲目」迷你播放卡（循环进度条、均衡器）+ Web Audio 合成一小段琶音。
// 无阴影、只动 transform / opacity，沿用站点的 M3 Expressive 弹簧令牌；reduced-motion 时只保留卡片。

const CODE_WORDS = ['carminium', 'encore'];
const TOTAL_SECONDS = 103; // 彩蛋"时长" 1:43

const reducedMotion = () =>
  !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

let audioCtx = null;

/** 合成一小段 A 大七琶音（A4–C#5–E5–F#5–A5），只在用户手势里播放 */
function playTune() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime + 0.02;

    const master = audioCtx.createGain();
    master.gain.value = 0.15;
    master.connect(audioCtx.destination);

    const notes = [440, 554.37, 659.25, 739.99, 880, 739.99, 554.37];
    notes.forEach((freq, i) => {
      const t = now + i * 0.105;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = i === 4 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(i === 4 ? 0.9 : 0.55, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + 1.15);
    });

    // 低音软垫
    const pad = audioCtx.createOscillator();
    const pg = audioCtx.createGain();
    pad.type = 'sine';
    pad.frequency.value = 220;
    pg.gain.setValueAtTime(0.0001, now);
    pg.gain.exponentialRampToValueAtTime(0.32, now + 0.09);
    pg.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    pad.connect(pg).connect(master);
    pad.start(now);
    pad.stop(now + 1.7);
  } catch {}
}

/** 从 (x, y) 喷出一小把 M3 色板彩纸，结束自动移除 */
function burst(x, y) {
  if (reducedMotion()) return;
  const colors = ['#F6B3C3', '#AFE0CF', '#E6CAFA', '#FFD2B6', '#FFDDE6', '#C9587A', '#FF8FA3', '#2D6458'];
  for (let i = 0; i < 18; i++) {
    const bit = document.createElement('i');
    bit.className = 'encore-bit';
    const size = 6 + Math.random() * 6;
    bit.style.cssText = [
      `left:${x}px`,
      `top:${y}px`,
      `width:${size}px`,
      `height:${size}px`,
      `background:${colors[i % colors.length]}`,
      `border-radius:${Math.random() < 0.55 ? '50%' : Math.random() < 0.5 ? '3px' : '999px'}`,
    ].join(';');
    document.body.appendChild(bit);

    const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.3;
    const dist = 70 + Math.random() * 150;
    const dx = Math.cos(ang) * dist;
    const up = Math.sin(ang) * dist;
    const fall = 90 + Math.random() * 140;
    const rot = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360);

    const anim = bit.animate(
      [
        { transform: 'translate(-50%, -50%) scale(.4) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(calc(-50% + ${dx * 0.7}px), calc(-50% + ${up}px)) scale(1) rotate(${rot * 0.55}deg)`,
          opacity: 1,
          offset: 0.42,
        },
        {
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${up + fall}px)) scale(.8) rotate(${rot}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 900 + Math.random() * 500,
        delay: Math.random() * 70,
        easing: 'cubic-bezier(.2, .65, .3, 1)',
        fill: 'forwards',
      },
    );
    anim.finished.then(() => bit.remove(), () => bit.remove());
    setTimeout(() => bit.remove(), 2200);
  }
}

export function initEncore() {
  const card = document.getElementById('encore');
  if (!card) return;
  const closeBtn = document.getElementById('encore-close');
  const bar = document.getElementById('encore-bar');
  const elapsed = document.getElementById('encore-elapsed');
  const play = document.querySelector('.hero-art .ha__play');
  const art = document.querySelector('.hero-art');

  let raf = 0;
  let startedAt = 0;

  const format = (sec) => {
    const s = Math.floor(sec);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };

  const tick = (now) => {
    const t = ((now - startedAt) / 1000) % TOTAL_SECONDS;
    if (elapsed) elapsed.textContent = format(t);
    if (bar) bar.style.transform = `scaleX(${(t / TOTAL_SECONDS).toFixed(4)})`;
    raf = requestAnimationFrame(tick);
  };

  const open = ({ sound = true, confetti = true } = {}) => {
    card.hidden = false;
    if (art) art.classList.add('is-encore');
    if (elapsed) elapsed.textContent = '0:00';
    if (bar) bar.style.transform = 'scaleX(0)';
    startedAt = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
    if (sound) playTune();
    if (confetti) {
      const r = play ? play.getBoundingClientRect() : null;
      const x = r ? r.left + r.width / 2 : innerWidth * 0.72;
      const y = r ? r.top + r.height / 2 : innerHeight * 0.42;
      burst(x, y);
    }
  };

  const close = () => {
    card.hidden = true;
    cancelAnimationFrame(raf);
    raf = 0;
    if (art) art.classList.remove('is-encore');
  };

  if (play) play.addEventListener('click', () => open());
  if (closeBtn) closeBtn.addEventListener('click', close);

  // 键盘序列：carminium / encore；Esc 关闭
  let buffer = '';
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !card.hidden) {
      close();
      return;
    }
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]')) return;
    if (typeof e.key !== 'string' || e.key.length !== 1) return;
    buffer = (buffer + e.key.toLowerCase()).slice(-16);
    if (CODE_WORDS.some((w) => buffer.endsWith(w))) {
      buffer = '';
      open();
    }
  });
}
