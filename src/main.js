// ===== Project Carminium 官网交互脚本 =====
import { heroIntro, revealOnScroll } from './motion.js';
import { initI18n } from './i18n.js';
import { initReleaseInfo } from './release.js';
import { initEncore } from './encore.js';

/**
 * AutoMix 演示：卡片内的视频静音循环预览，点击任意入口在独立 dialog 中播放完整视频
 */
function initAutoMixDialog() {
  const dialog = document.getElementById('automix-dialog');
  const video = document.getElementById('automix-video');
  const preview = document.getElementById('automix-preview');
  if (!dialog || !video) return;

  const open = () => {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    video.currentTime = 0;
    const p = video.play();
    if (p) p.catch(() => {});
  };

  document.querySelectorAll('[data-automix-open]').forEach((el) => {
    el.addEventListener('click', open);
  });

  const closeBtn = document.getElementById('automix-close');
  if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());

  // 点击遮罩关闭（点击 dialog 自身空白区域）
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // 关闭（含 Esc）时暂停并回到开头
  dialog.addEventListener('close', () => {
    video.pause();
    video.currentTime = 0;
  });

  // 预览视频被系统策略拦截自动播放时静默处理
  if (preview) {
    const p = preview.play();
    if (p) p.catch(() => {});
  }
}

/**
 * Hero 插画微动效：滚出视口时暂停 CSS 动画，回到视口继续
 */
function initHeroArt() {
  const wrap = document.querySelector('.hero__art');
  const art = wrap && wrap.querySelector('.hero-art');
  if (!art || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    art.classList.toggle('is-paused', !entries[0].isIntersecting);
  }, { threshold: 0 });
  io.observe(wrap);
}

initI18n();          // 语言切换（默认跟随浏览器语言，可手动切换并记住选择）
initReleaseInfo();   // 真实 GitHub 版本识别：最新 Release 版本号 + 各平台对应 Release 链接
initAutoMixDialog();
initHeroArt();
initEncore();
heroIntro();       // 首屏入场：标题/副标题/按钮依次上浮，插画走低过冲 enter 弹簧
revealOnScroll();  // 滚动进入视口：spatial 弹簧位移上浮 + 透明度收口
