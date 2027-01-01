// ===== Carminium 界面实时预览（复刻自主程序 web/ 的界面结构、图标与设计语言） =====
import './preview.css';

const COOKIE_PATH = 'M0.5 0.00515C0.52561 0.00515 0.55123 0.01546 0.57001 0.03608C0.59493 0.06343 0.6335 0.07376 0.66875 0.06254C0.7219 0.04561 0.7781 0.07805 0.79001 0.13255C0.79792 0.16869 0.82615 0.19693 0.8623 0.20483C0.91679 0.21675 0.94923 0.27294 0.93231 0.32609C0.92108 0.36135 0.93142 0.39992 0.95877 0.42484C1 0.4624 1 0.52729 0.95877 0.56485C0.93142 0.58978 0.92108 0.62834 0.93231 0.6636C0.94923 0.71675 0.91679 0.77294 0.8623 0.78486C0.82615 0.79277 0.79792 0.821 0.79001 0.85715C0.7781 0.91164 0.7219 0.94408 0.66875 0.92716C0.6335 0.91593 0.59493 0.92626 0.57001 0.95361C0.53244 0.99485 0.46756 0.99485 0.42999 0.95361C0.40507 0.92626 0.3665 0.91593 0.33125 0.92716C0.2781 0.94408 0.2219 0.91164 0.20999 0.85715C0.20208 0.821 0.17385 0.79277 0.1377 0.78486C0.08321 0.77294 0.05077 0.71675 0.06769 0.6636C0.07892 0.62834 0.06858 0.58978 0.04123 0.56485C0 0.52729 0 0.4624 0.04123 0.42484C0.06858 0.39992 0.07892 0.36135 0.06769 0.32609C0.05077 0.27294 0.08321 0.21675 0.1377 0.20483C0.17385 0.19693 0.20208 0.16869 0.20999 0.13255C0.2219 0.07805 0.2781 0.04561 0.33125 0.06254C0.3665 0.07376 0.40507 0.06343 0.42999 0.03608C0.44877 0.01546 0.47439 0.00515 0.5 0.00515Z';

const SHAPE_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><clipPath id="aw-cookie" clipPathUnits="objectBoundingBox"><path d="${COOKIE_PATH}"/></clipPath></defs></svg>`;

const RAIL_ITEMS = [
  ['auto_awesome', '发现'],
  ['explore', '漫游'],
  ['music_note', '音乐'],
  ['album', '专辑'],
  ['person', '艺术家'],
  ['folder_open', '媒体库'],
  ['history', '历史'],
  ['favorite', '喜爱'],
  ['queue_music', '歌单'],
];

function railHTML(activeIndex) {
  return RAIL_ITEMS.map(
    ([icon, label], i) =>
      `<button class="aw-rail-item${i === activeIndex ? ' is-active' : ''}" type="button" data-nav tabindex="-1"><span class="aw-ic">${icon}</span><em>${label}</em></button>`
  ).join('');
}

const TITLEBAR = `
  <div class="aw-titlebar">
    <div class="aw-tb-left">
      <span class="aw-tb-btn aw-ic">arrow_back</span>
      <span class="aw-tb-logo"><img src="/logo.svg" alt=""/></span>
      <span class="aw-tb-title">Project Carminium</span>
    </div>
    <div class="aw-tb-right">
      <span class="aw-tb-btn aw-ic">more_vert</span>
      <span class="aw-tb-btn aw-ic">remove</span>
      <span class="aw-tb-btn aw-ic">check_box_outline_blank</span>
      <span class="aw-tb-btn aw-ic">close</span>
    </div>
  </div>`;

// ---------- 演示数据（不照搬截图里的曲目） ----------
const TRACKS = [
  {
    title: '星屑のメロディ', artist: '星野ルナ', album: 'Starlight EP', dur: 206, art: 'aw-p6',
    lines: [
      ['夜風に揺れる街の灯り', '夜风中摇曳的街灯'],
      ['遠い記憶がそっと蘇る', '遥远的记忆轻轻苏醒'],
      ['君の声を探している', '我仍在寻找你的声音'],
      ['星屑のメロディ響け', '星屑的旋律啊 回响吧'],
      ['この夜を越えて', '越过这片夜色'],
      ['いつかまた笑えるなら', '若有一天还能再次微笑'],
    ],
  },
  {
    title: '夜明けのプロローグ', artist: '朝凪レイ', album: 'First Light', dur: 242, art: 'aw-p2',
    lines: [
      ['まだ暗い空の端に', '在仍然昏暗的天空边缘'],
      ['最初の光が滲む', '第一缕光悄然晕开'],
      ['止まったままの時計', '停摆的时钟'],
      ['もう一度動き出す', '再一次开始转动'],
      ['夜明けのプロローグ', '黎明的序章'],
      ['僕らの物語へ', '走向我们的故事'],
    ],
  },
  {
    title: 'Summer Static', artist: 'Neon Tide', album: 'Coastal Drive', dur: 192, art: 'aw-p4',
    lines: [
      ['Salt air on the radio', '收音机里飘着海风'],
      ['Static in the afternoon', '午后的白噪音'],
      ['Drive until the streetlights glow', '一路开到街灯亮起'],
      ['Summer static, stay with me', '夏日的电流声 留在我身边'],
      ['We are almost home', '我们快到家了'],
      ['We are almost home', '我们快到家了'],
    ],
  },
  {
    title: '花火とリフレイン', artist: '水瀬ユイ', album: '夏の余白', dur: 228, art: 'aw-p3',
    lines: [
      ['夏の終わりを告げる風', '宣告夏天结束的风'],
      ['浴衣の袖が揺れている', '浴衣的袖口轻轻摆动'],
      ['一瞬だけ咲いた光', '只绽放了一瞬的光'],
      ['花火とリフレイン', '烟花与副歌'],
      ['君の横顔を焼き付けて', '把侧脸烙印在心底'],
      ['また来年もと言えなくて', '却说不出口明年也要一起'],
    ],
  },
  {
    title: 'Midnight City Pop', artist: '真夜中クルーズ', album: 'Neon Avenue', dur: 255, art: 'aw-p5',
    lines: [
      ['午前零時の交差点', '午夜零点的十字路口'],
      ['ネオンの海を泳ぐ', '在霓虹的海里游弋'],
      ['Midnight city pop', '午夜都市流行'],
      ['カーステレオが歌う', '车载音响在歌唱'],
      ['二度と戻れない夜', '再也回不去的夜晚'],
      ['どうか醒めないで', '请别让我醒来'],
    ],
  },
];

const PICKS = [
  { title: '每日推荐', sub: '推荐 · 30 首曲目', cover: 'aw-p1', big: true, kind: '每日推荐', track: 0 },
  { title: 'J-Pop 新发现', sub: '推荐 · 3 首曲目', cover: 'aw-p2', kind: 'J-Pop 新发现', track: 2 },
  { title: 'アニメ新发现', sub: '推荐 · 6 首曲目', cover: 'aw-p3', kind: 'アニメ新发现', track: 1 },
  { title: 'エレクトロニック新发现', sub: '推荐 · 8 首曲目', cover: 'aw-p4', kind: 'エレクトロニック新发现', track: 3 },
  { title: 'ヒップホップ / ラップ新发现', sub: '推荐 · 4 首曲目', cover: 'aw-p5', kind: 'ヒップホップ / ラップ新发现', track: 4 },
];

// 全窗口正在播放页：曲目与歌词（按播放进度均匀映射）
const NOW = {
  title: '星屑のメロディ', artist: '星野ルナ', album: 'Starlight EP · Single', art: 'aw-p7', dur: 158, start: 32,
  lines: [
    ['夜風に揺れる街の灯り', '夜风中摇曳的街灯'],
    ['遠い記憶がそっと蘇る', '遥远的记忆轻轻苏醒'],
    ['君の声を探している', '我仍在寻找你的声音'],
    ['星屑のメロディ響け', '星屑的旋律啊 回响吧'],
    ['この夜を越えて', '越过这片夜色'],
    ['いつかまた笑えるなら', '若有一天还能再次微笑'],
    ['手を伸ばして空へ', '伸出手 伸向天空'],
    ['忘れないよこの瞬間を', '不会忘记 这一刻'],
    ['明日へ続く光の中で', '在通往明天的光里'],
  ],
};

const DISCOVER_HTML = `
<div class="appwin aw aw--a" data-playing="true">
  <div class="aw-body">
    <nav class="aw-rail" aria-label="主导航预览">${railHTML(0)}</nav>
    <main class="aw-main">
      <header class="aw-greet"><h3>上午好</h3><span>开启新一天的音乐</span></header>
      <div class="aw-search"><span class="aw-ic">search</span><span>搜索音乐、专辑、艺术家或歌单...</span></div>
      <div class="aw-section-head"><h4>今日精选</h4><span>根据收听记录每日生成的曲目推荐</span></div>
      <div class="aw-featured">
        ${PICKS.map(
          (p, i) => `<button class="aw-card${p.big ? ' aw-card--big' : ''}${i === 0 ? ' is-picked' : ''}" type="button" data-pick="${i}" title="点击播放「${p.title}」">
          <span class="aw-cover aw-cookie ${p.cover}"></span>
          <strong>${p.title}</strong>
          <em><span class="aw-ic">auto_awesome</span>${p.sub}</em>
        </button>`
        ).join('')}
      </div>
      <div class="aw-explore"><h4>探索新声</h4></div>
      <div class="aw-explore-sub"><span class="aw-ic">auto_awesome</span>探索 · 50 首曲目</div>
      <div class="aw-am-head"><h4>与 AUTOMIX 契合</h4><span>节奏稳定、曲风相近，过渡点干净且相邻曲目顺畅衔接</span></div>
      <div class="aw-am-card">
        <button class="aw-cover aw-cookie aw-p5" type="button" data-pick="4" title="点击播放「与 AutoMix 契合」"></button>
        <div><strong>与 AutoMix 契合</strong><em><span class="aw-ic">auto_awesome</span>AutoMix · 40 首曲目</em></div>
      </div>
      <div class="aw-daily">每日合集</div>
    </main>
    <aside class="aw-np" aria-label="正在播放面板预览">
      <div class="aw-np-top">
        <button class="aw-round" type="button" tabindex="-1" aria-label="收起"><span class="aw-ic">expand_less</span></button>
        <button class="aw-pill" type="button" tabindex="-1"><span class="aw-ic">open_in_full</span>全窗口视图<span class="aw-ic">arrow_drop_down</span></button>
      </div>
      <div class="aw-tabs" role="tablist" aria-label="信息面板">
        <button class="is-active" type="button" role="tab" data-tab="info">音乐信息</button>
        <button type="button" role="tab" data-tab="queue">播放队列</button>
        <button type="button" role="tab" data-tab="lyrics">歌词</button>
      </div>

      <div class="aw-np-panels">
        <div class="aw-np-panel is-active" data-panel="info">
          <div class="aw-np-art aw-p6" data-np-art></div>
          <div class="aw-np-info">
            <div><strong data-np-title>星屑のメロディ</strong><em data-np-artist>星野ルナ</em><small data-np-album>Starlight EP</small></div>
            <button class="aw-round aw-kebab" type="button" tabindex="-1" aria-label="更多"><span class="aw-ic">more_vert</span></button>
          </div>
          <div class="aw-prog">
            <div class="aw-prog-track" data-seek title="点击或拖动进度条"><i data-prog-fill></i><b data-prog-knob></b></div>
            <div class="aw-prog-meta"><span data-time-cur>0:21</span><span class="aw-badge">无损</span><span data-time-end>-3:05</span></div>
          </div>
        </div>

        <div class="aw-np-panel" data-panel="queue">
          <div class="aw-queue-head"><span>接下来播放</span><span data-queue-count>5 首</span></div>
          <div class="aw-queue" data-queue></div>
        </div>

        <div class="aw-np-panel" data-panel="lyrics">
          <div class="aw-queue-head"><span>歌词</span><span>点击歌词可跳转</span></div>
          <div class="aw-np-lyrics" data-np-lyrics></div>
        </div>
      </div>

      <div class="aw-transport">
        <button class="aw-tbtn" type="button" data-prev aria-label="上一首"><span class="aw-ic">skip_previous</span></button>
        <button class="aw-tbtn aw-tbtn--main" type="button" data-play aria-label="播放或暂停"><span class="aw-ic">pause</span></button>
        <button class="aw-tbtn" type="button" data-next aria-label="下一首"><span class="aw-ic">skip_next</span></button>
      </div>
      <div class="aw-tools">
        <button class="aw-tool" type="button" data-tool="shuffle" aria-label="随机播放"><span class="aw-ic">shuffle</span></button>
        <button class="aw-tool" type="button" data-tool="repeat" aria-label="循环"><span class="aw-ic">repeat</span></button>
        <button class="aw-tool" type="button" data-heart aria-label="喜爱"><span class="aw-ic">favorite</span></button>
        <button class="aw-tool aw-tool--txt" type="button" tabindex="-1">shrd</button>
        <button class="aw-tool" type="button" tabindex="-1" aria-label="播放队列"><span class="aw-ic">queue_music</span></button>
      </div>
      <div class="aw-vol">
        <span class="aw-ic" data-vol-icon>volume_up</span>
        <div class="aw-vol-track" data-vol title="点击或拖动调节音量"><i data-vol-fill></i></div>
        <span data-vol-num>100</span>
      </div>
    </aside>
  </div>
  ${TITLEBAR}
</div>`;

const NOWPLAYING_HTML = `
<div class="appwin aw aw--b" data-playing="true">
  <div class="aw-bg" aria-hidden="true">
    <i class="aw-blob aw-blob--1"></i><i class="aw-blob aw-blob--2"></i><i class="aw-blob aw-blob--3"></i><i class="aw-blob aw-blob--4"></i><i class="aw-blob aw-blob--5"></i>
    <i class="aw-dots aw-dots--1"></i><i class="aw-dots aw-dots--2"></i><i class="aw-dots aw-dots--3"></i>
    <i class="aw-flower aw-flower--1"></i><i class="aw-flower aw-flower--2"></i>
  </div>
  <div class="aw-bwrap">
    <nav class="aw-rail" aria-label="主导航预览">${railHTML(1)}</nav>
    <div class="aw-npfull">
      <div class="aw-left">
        <div class="aw-bigart ${NOW.art}"></div>
        <div class="aw-binfo">
          <div><strong>${NOW.title}</strong><em>${NOW.artist}</em><small>${NOW.album}</small></div>
          <button class="aw-round aw-kebab" type="button" tabindex="-1" aria-label="更多"><span class="aw-ic">more_vert</span></button>
        </div>
        <div class="aw-phys" data-seek title="点击或拖动进度条">
          <span class="aw-phys-line"></span><span class="aw-phys-fill" data-b-fill></span><span class="aw-phys-knob" data-b-knob></span><span class="aw-phys-bump"></span>
        </div>
        <div class="aw-prog-meta aw-prog-meta--b"><span data-b-cur>0:32</span><span>标准</span><span data-b-end>-2:06</span></div>
        <div class="aw-transport">
          <button class="aw-tbtn" type="button" data-prev aria-label="重新开始"><span class="aw-ic">skip_previous</span></button>
          <button class="aw-tbtn aw-tbtn--main" type="button" data-play aria-label="播放或暂停"><span class="aw-ic">pause</span></button>
          <button class="aw-tbtn" type="button" data-next aria-label="下一句歌词"><span class="aw-ic">skip_next</span></button>
        </div>
        <div class="aw-tools">
          <button class="aw-tool" type="button" data-tool="shuffle" aria-label="随机播放"><span class="aw-ic">shuffle</span></button>
          <button class="aw-tool" type="button" data-tool="repeat" aria-label="单曲循环"><span class="aw-ic">repeat</span></button>
          <button class="aw-tool" type="button" data-heart aria-label="喜爱"><span class="aw-ic">favorite</span></button>
          <button class="aw-tool aw-tool--txt" type="button" tabindex="-1">shrd</button>
          <button class="aw-tool" type="button" tabindex="-1" aria-label="播放队列"><span class="aw-ic">queue_music</span></button>
        </div>
        <div class="aw-vol">
          <span class="aw-ic" data-vol-icon>volume_up</span>
          <div class="aw-vol-track" data-vol title="点击或拖动调节音量"><i data-vol-fill></i></div>
          <span data-vol-num>92</span>
        </div>
      </div>
      <div class="aw-lyrics" aria-label="歌词预览">
        <div class="aw-lyrics-inner" data-ly-inner>
          ${NOW.lines
            .map(
              ([jp, cn], i) =>
                `<button class="aw-ly${i === 1 ? ' is-active' : ''}" type="button" data-ly="${i}"><span class="aw-ly-jp">${jp}</span><span class="aw-ly-cn">${cn}</span></button>`
            )
            .join('')}
        </div>
      </div>
    </div>
    <div class="aw-bottombar">
      <div class="aw-embed"><span class="aw-ic">lyrics</span>EMBEDDED<span class="aw-ic">arrow_drop_down</span></div>
      <div class="aw-bb-right">
        <button class="aw-circle" type="button" tabindex="-1" aria-label="搜索"><span class="aw-ic">search</span></button>
        <button class="aw-circle" type="button" data-toggle-cn title="切换歌词翻译"><span class="aw-ic">translate</span></button>
        <button class="aw-circle" type="button" tabindex="-1" aria-label="调节"><span class="aw-ic">tune</span></button>
        <button class="aw-circle" type="button" tabindex="-1" aria-label="歌词"><span class="aw-ic">lyrics</span></button>
      </div>
    </div>
  </div>
  ${TITLEBAR}
</div>`;

const HINTS = {
  discover: '可交互预览 · 点封面 / 切标签 / 拖进度条 / 调音量',
  nowplaying: '可交互预览 · 点歌词 / 拖进度条 / 切翻译 / 调音量',
};

const fmt = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// 所有预览播放器共用一个 rAF 时钟
const players = [];
let rafStarted = false;
function startClock() {
  if (rafStarted) return;
  rafStarted = true;
  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    for (const p of players) {
      if (!p.playing || !p.visible) continue;
      p.t += dt;
      if (p.t >= p.dur) {
        if (p.onEnd) p.onEnd();
        else p.t = 0;
      }
      p.render();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function bindDrag(el, onRatio) {
  const apply = (e) => {
    const r = el.getBoundingClientRect();
    onRatio(clamp01((e.clientX - r.left) / r.width));
  };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try { el.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
    apply(e);
    const move = (ev) => apply(ev);
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  });
}

// 播放/暂停、工具按钮、音量 — 两套预览共用
function bindControls(el, player, state) {
  const playBtn = el.querySelector('[data-play]');
  const playIcon = playBtn.querySelector('.aw-ic');
  const syncPlay = () => {
    player.playing = state.playing;
    el.dataset.playing = String(state.playing);
    playIcon.textContent = state.playing ? 'pause' : 'play_arrow';
  };
  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    syncPlay();
  });

  el.querySelectorAll('[data-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.tool;
      btn.classList.toggle('is-on');
      state[key] = btn.classList.contains('is-on');
      player[key] = state[key];
    });
  });

  el.querySelectorAll('[data-heart]').forEach((heart) => {
    heart.addEventListener('click', () => heart.classList.toggle('is-on'));
  });

  // 音量
  const vol = el.querySelector('[data-vol]');
  const volFill = el.querySelector('[data-vol-fill]');
  const volNum = el.querySelector('[data-vol-num]');
  const volIcon = el.querySelector('[data-vol-icon]');
  const renderVol = () => {
    const v = Math.round(state.volume);
    volFill.style.width = `${v}%`;
    vol.style.setProperty('--v', `${v}%`);
    volNum.textContent = String(v);
    volIcon.textContent = v === 0 ? 'volume_off' : v < 50 ? 'volume_down' : 'volume_up';
  };
  bindDrag(vol, (r) => {
    state.volume = Math.round(r * 100);
    renderVol();
  });
  renderVol();

  // 导航高亮
  el.querySelectorAll('[data-nav]').forEach((nav) => {
    nav.addEventListener('click', () => {
      el.querySelectorAll('[data-nav]').forEach((n) => n.classList.toggle('is-active', n === nav));
    });
  });

  syncPlay();
  return { playIcon };
}

// ======================= 预览 A：发现页 =======================
function initDiscover(box) {
  box.innerHTML = SHAPE_DEFS + DISCOVER_HTML;
  const el = box.querySelector('.aw--a');

  const state = { idx: 0, t: 21, playing: true, volume: 100, shuffle: false, repeat: false, panel: 'info' };
  const player = {
    t: 21,
    dur: TRACKS[0].dur,
    playing: true,
    repeat: false,
    visible: true,
    onEnd: null,
    render: renderAll,
  };

  const art = el.querySelector('[data-np-art]');
  const titleEl = el.querySelector('[data-np-title]');
  const artistEl = el.querySelector('[data-np-artist]');
  const albumEl = el.querySelector('[data-np-album]');
  const fill = el.querySelector('[data-prog-fill]');
  const knob = el.querySelector('[data-prog-knob]');
  const cur = el.querySelector('[data-time-cur]');
  const end = el.querySelector('[data-time-end]');
  const queueEl = el.querySelector('[data-queue]');
  const queueCount = el.querySelector('[data-queue-count]');
  const npLyrics = el.querySelector('[data-np-lyrics]');
  const tabs = [...el.querySelectorAll('.aw-tabs button')];
  const panels = [...el.querySelectorAll('.aw-np-panel')];
  const cards = [...el.querySelectorAll('[data-pick]')];

  const { playIcon } = bindControls(el, player, state);
  const track = () => TRACKS[state.idx];

  function renderQueue() {
    queueEl.innerHTML = TRACKS.map(
      (t, i) => `<button class="aw-qrow${i === state.idx ? ' is-current' : ''}" type="button" data-queue-pick="${i}">
        <span class="aw-qart ${t.art}"></span>
        <span class="aw-qmeta"><strong>${t.title}</strong><em>${t.artist}</em></span>
        <span class="aw-qdur">${fmt(t.dur)}</span>
        <span class="aw-ic aw-qplay">${i === state.idx ? 'graphic_eq' : 'play_arrow'}</span>
      </button>`
    ).join('');
    queueCount.textContent = `${TRACKS.length} 首`;
    queueEl.querySelectorAll('[data-queue-pick]').forEach((row) => {
      row.addEventListener('click', () => selectTrack(Number(row.dataset.queuePick)));
    });
  }

  function renderNpLyrics() {
    const n = track().lines.length;
    const active = Math.min(n - 1, Math.floor(clamp01(player.t / player.dur) * n));
    npLyrics.innerHTML = track().lines
      .map(
        ([jp, cn], i) =>
          `<button class="aw-nply${i === active ? ' is-active' : ''}" type="button" data-nply="${i}"><span class="aw-nply-jp">${jp}</span><span class="aw-nply-cn">${cn}</span></button>`
      )
      .join('');
    npLyrics.querySelectorAll('[data-nply]').forEach((b) => {
      b.addEventListener('click', () => {
        player.t = ((Number(b.dataset.nply) + 0.5) / n) * player.dur;
        renderAll();
      });
    });
  }

  function renderAll() {
    state.t = player.t;
    const r = clamp01(player.t / player.dur);
    fill.style.width = `${(r * 100).toFixed(2)}%`;
    knob.style.left = `${(r * 100).toFixed(2)}%`;
    cur.textContent = fmt(player.t);
    end.textContent = `-${fmt(player.dur - player.t)}`;
    if (state.panel === 'lyrics') {
      const n = track().lines.length;
      const active = Math.min(n - 1, Math.floor(r * n));
      npLyrics.querySelectorAll('.aw-nply').forEach((b, i) => b.classList.toggle('is-active', i === active));
    }
  }

  function selectTrack(i, { autoplay = true } = {}) {
    state.idx = i;
    player.t = 0;
    player.dur = TRACKS[i].dur;
    if (autoplay) {
      state.playing = true;
      player.playing = true;
      el.dataset.playing = 'true';
      playIcon.textContent = 'pause';
    }
    const t = TRACKS[i];
    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    albumEl.textContent = t.album;
    art.className = `aw-np-art ${t.art}`;
    cards.forEach((c) => c.classList.toggle('is-picked', Number(c.dataset.pick) === i));
    renderQueue();
    renderNpLyrics();
    renderAll();
  }

  // 进度条拖动 / 点击
  bindDrag(el.querySelector('[data-seek]'), (ratio) => {
    player.t = ratio * player.dur;
    renderAll();
  });

  // 今日精选卡片（与「与 AutoMix 契合」封面）
  cards.forEach((card) => {
    card.addEventListener('click', () => selectTrack(PICKS[Number(card.dataset.pick)].track));
  });

  // 标签页切换（信息 / 队列 / 歌词）
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.panel = tab.dataset.tab;
      tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      panels.forEach((p) => p.classList.toggle('is-active', p.dataset.panel === state.panel));
      if (state.panel === 'lyrics') renderNpLyrics();
    });
  });

  // 上一首 / 下一首（随机开启时随机跳）
  const step = (dir) => {
    if (state.shuffle) {
      let n = state.idx;
      while (n === state.idx) n = Math.floor(Math.random() * TRACKS.length);
      selectTrack(n);
    } else {
      selectTrack((state.idx + dir + TRACKS.length) % TRACKS.length);
    }
  };
  el.querySelector('[data-prev]').addEventListener('click', () => step(-1));
  el.querySelector('[data-next]').addEventListener('click', () => step(1));

  // 播完自动切下一首或单曲循环
  player.onEnd = () => {
    if (state.repeat) {
      player.t = 0;
    } else {
      step(1);
    }
  };

  renderQueue();
  renderNpLyrics();
  renderAll();

  players.push(player);
  return player;
}

// ======================= 预览 B：全窗口正在播放 =======================
function initNowPlaying(box) {
  box.innerHTML = SHAPE_DEFS + NOWPLAYING_HTML;
  const el = box.querySelector('.aw--b');

  const state = { playing: true, volume: 92, shuffle: false, repeat: false };
  const player = {
    t: NOW.start,
    dur: NOW.dur,
    playing: true,
    repeat: false,
    visible: true,
    onEnd: null,
    render: renderAll,
  };

  const fill = el.querySelector('[data-b-fill]');
  const knob = el.querySelector('[data-b-knob]');
  const cur = el.querySelector('[data-b-cur]');
  const end = el.querySelector('[data-b-end]');
  const lyricsBox = el.querySelector('.aw-lyrics');
  const lyricsInner = el.querySelector('[data-ly-inner]');
  const lines = [...el.querySelectorAll('[data-ly]')];
  const n = lines.length;
  let lastActive = -1;

  const { playIcon } = bindControls(el, player, state);
  const activeIndex = () => Math.min(n - 1, Math.floor(clamp01(player.t / player.dur) * n));

  function scrollToActive(active, smooth = true) {
    const line = lines[active];
    if (!line) return;
    const boxH = lyricsBox.clientHeight;
    const target = line.offsetTop + line.offsetHeight / 2 - boxH * 0.38;
    const max = Math.max(0, lyricsInner.scrollHeight - boxH);
    const y = Math.min(max, Math.max(0, target));
    lyricsInner.style.transition = smooth ? '' : 'none';
    lyricsInner.style.transform = `translateY(${-y}px)`;
    if (!smooth) requestAnimationFrame(() => (lyricsInner.style.transition = ''));
  }

  function renderAll() {
    const r = clamp01(player.t / player.dur);
    const pct = `${(r * 100).toFixed(2)}%`;
    fill.style.width = pct;
    knob.style.left = pct;
    cur.textContent = fmt(player.t);
    end.textContent = `-${fmt(player.dur - player.t)}`;
    const active = activeIndex();
    if (active !== lastActive) {
      lastActive = active;
      lines.forEach((l, i) => l.classList.toggle('is-active', i === active));
      scrollToActive(active);
    }
  }

  // 进度条
  bindDrag(el.querySelector('[data-seek]'), (ratio) => {
    player.t = ratio * player.dur;
    renderAll();
  });

  // 歌词点击跳转
  lines.forEach((line) => {
    line.addEventListener('click', () => {
      const i = Number(line.dataset.ly);
      player.t = ((i + 0.5) / n) * player.dur;
      state.playing = true;
      player.playing = true;
      el.dataset.playing = 'true';
      playIcon.textContent = 'pause';
      renderAll();
    });
  });

  // 上一首（回到开头）/ 下一句
  el.querySelector('[data-prev]').addEventListener('click', () => {
    player.t = 0;
    renderAll();
  });
  el.querySelector('[data-next]').addEventListener('click', () => {
    const next = Math.min(n - 1, activeIndex() + 1);
    player.t = ((next + 0.5) / n) * player.dur;
    renderAll();
  });

  // 翻译开关
  const cnBtn = el.querySelector('[data-toggle-cn]');
  cnBtn.classList.add('is-on');
  cnBtn.addEventListener('click', () => {
    el.classList.toggle('is-no-cn');
    cnBtn.classList.toggle('is-on');
  });

  player.onEnd = () => {
    player.t = 0;
  };

  // 初始定位到当前歌词
  renderAll();
  requestAnimationFrame(() => scrollToActive(activeIndex(), false));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => scrollToActive(activeIndex(), false));

  players.push(player);
  return player;
}

const INIT = { discover: initDiscover, nowplaying: initNowPlaying };

export function initPreviews() {
  const boxes = [...document.querySelectorAll('[data-app-preview]')];
  if (!boxes.length) return;

  boxes.forEach((box) => {
    const init = INIT[box.dataset.appPreview];
    if (!init) return;

    const player = init(box);
    const win = box.querySelector('.appwin');

    // 引导提示（不随画布缩放，置于画布之外层）
    box.insertAdjacentHTML(
      'beforeend',
      `<div class="aw-hint" aria-hidden="true"><i></i><span>${HINTS[box.dataset.appPreview] || '可交互预览 · 点点看'}</span></div>`
    );
    box.classList.add('app-preview--live');

    // 固定 1280×779 逻辑画布按容器宽度整体缩放
    const fit = () => {
      const s = box.clientWidth / 1280;
      win.style.transform = `scale(${s})`;
    };
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(box);
    else window.addEventListener('resize', fit);

    // 首次交互后收起引导提示
    box.addEventListener(
      'pointerdown',
      () => {
        box.classList.add('is-touched');
      },
      { passive: true }
    );

    // 离开视口时暂停时钟，节省资源
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => entries.forEach((e) => (player.visible = e.isIntersecting)),
        { threshold: 0.05 }
      ).observe(box);
    }
  });

  startClock();
}
