// ===== Project Carminium 官网交互脚本 =====
import { heroIntro, revealOnScroll } from './motion.js';

/**
 * 生成 AutoMix 演示的音频波形条
 * 69 根柱体、柱宽 4、间距 5.2、五段配色与高度全部取自设计稿 SVG（逐条数值对齐）
 */
const WAVE_HEIGHTS = [
  15.0, 64.376, 98.532, 108.789, 98.687, 128.197, 163.496, 172.935, 156.763, 154.582,
  180.507, 181.866, 155.97, 120.458, 136.827, 133.749, 105.518, 58.774, 62.742, 66.54,
  63.754, 48.928, 58.489, 87.53, 91.719, 69.733, 48.337, 70.523, 72.227, 49.059,
  25.116, 61.509, 85.289, 83.225, 58.45, 67.364, 86.165, 79.294, 46.91, 29.143,
  71.244, 94.767, 95.275, 84.437, 131.449, 159.944, 161.994, 142.069, 164.306, 186.075,
  180.746, 149.865, 137.924, 150.241, 138.808, 102.125, 62.787, 73.478, 66.575, 61.565,
  46.033, 82.212, 108.955, 108.742, 84.463, 88.932, 108.409, 103.384, 73.724,
];
const WAVE_BANDS = [
  { until: 14, color: '#D685A0' },
  { until: 28, color: '#E5A2B6' },
  { until: 41, color: '#F1ABC1' },
  { until: 55, color: '#ACD8CB' },
  { until: 69, color: '#8BC1B1' },
];
const PLAY_ICON = '<svg viewBox="947 1729 29 33" fill="none"><path d="M950 1730L973 1743C975.667 1744.34 975.667 1746 973 1748L950 1761C948 1761.67 947 1760.67 947 1758V1733C947 1730.34 948 1729.34 950 1730Z" fill="#713249"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 29 33" fill="none"><rect x="5" y="4" width="7" height="25" rx="2" fill="#713249"/><rect x="17" y="4" width="7" height="25" rx="2" fill="#713249"/></svg>';

function buildWaveform() {
  const wave = document.getElementById('waveform');
  if (!wave) return;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < WAVE_HEIGHTS.length; i++) {
    const bar = document.createElement('span');
    bar.className = 'wave__bar';
    bar.style.height = `${WAVE_HEIGHTS[i]}px`;
    bar.style.background = WAVE_BANDS.find((b) => i < b.until).color;
    bar.style.setProperty('--d', `${(-((i * 0.07) % 1.4)).toFixed(2)}s`);
    frag.appendChild(bar);
  }
  wave.appendChild(frag);

  // 播放/暂停切换
  const playBtn = document.getElementById('wave-play');
  if (playBtn) {
    let playing = true;
    playBtn.addEventListener('click', () => {
      playing = !playing;
      wave.classList.toggle('is-paused', !playing);
      playBtn.innerHTML = playing ? PLAY_ICON : PAUSE_ICON;
    });
  }
}

buildWaveform();
heroIntro();       // 首屏入场：标题/副标题/按钮依次上浮，插画走低过冲 enter 弹簧
revealOnScroll();  // 滚动进入视口：spatial 弹簧位移上浮 + 透明度收口
