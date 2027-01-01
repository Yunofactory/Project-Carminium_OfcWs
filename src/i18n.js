// ===== 官网多语言（zh-CN / en / ja）=====
// 文案通过 data-i18n / data-i18n-html / data-i18n-aria / data-i18n-alt 挂到 DOM 上，
// 切换语言只替换文本、属性与 <html lang>，不动版本号（由 release.js 填真实 GitHub 版本）。

const STORAGE_KEY = 'carminium.lang';

export const LANGS = [
  { code: 'zh-CN', short: '中文', name: '简体中文' },
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'ja', short: '日本語', name: '日本語' },
];

const DICT = {
  'zh-CN': {
    'meta.title': 'Project Carminium — 别具乐格',
    'meta.desc': '纯粹的本地和 Navidrome 音乐播放器，以 Material You Expressive 为灵感。',
    'nav.main': '主导航',
    'nav.features': '功能',
    'nav.automix': 'AutoMix',
    'nav.opensource': '开源',
    'nav.get': '获取',
    'nav.lang': '切换语言',
    'lang.menu': '选择语言',

    'hero.title': '别具<span class="accent">乐</span>格。',
    'hero.sub': '纯粹的本地和 Navidrome 音乐播放器，以 Material&nbsp;You&nbsp;Expressive 为灵感。',
    'hero.cta.primary': '获取 Project Carminium',
    'hero.cta.secondary': '了解功能',
    'hero.support': '支持&nbsp;&nbsp;<strong>Windows / macOS / Linux</strong>',

    'section.aside': '音源<span class="sep">/</span>设计<span class="sep">/</span>体验',

    'c1.title': '<span class="nb">本地与自建流媒体</span><span class="nb">同在一位。</span>',
    'c1.body': 'Project Carminium 支持无限个流媒体服务器（btw 只要你的设备支撑得住）和本地音源，同时特别支持 osu! 曲库的导入和播放。',
    'c1.chip1': '本地音源',
    'c1.chip2': 'osu! 曲库',
    'c1.chip3': 'Navidrome',
    'c1.chip4': 'Subsonic',
    'c1.chip5': 'WebDAV',
    'c1.chip6': 'SMB',
    'c1.alt': 'Project Carminium 真实程序截图：发现页（今日精选、每日合集与底部播放栏）',

    'c2.title': '独具一格的设计。',
    'c2.body': '始于 Material You Expressive，但不止于。融合了其他音乐软件所存在的流体背景等，使其从其他软件过度来更加容易。',
    'c2.chip1': 'Material You Expressive',
    'c2.chip2': '流体背景',
    'c2.chip3': '内容取色',
    'c2.chip4': '模糊封面',
    'c2.chip5': '自定义字体',
    'c2.chip6': '桌面歌词',
    'c2.alt': 'Project Carminium 真实程序截图：全窗口正在播放页（专辑画面、歌词与控制区）',

    'automix.title': '极为先进的<br/>AutoMix。',
    'automix.body': '极度接近 Apple Music 体验的 AutoMix，使得本地用户也可以获得和在流媒体一样无缝的体验。',
    'automix.chip1': '节拍匹配',
    'automix.chip2': '进出点选择',
    'automix.chip3': '节拍变速',
    'automix.chip4': '过渡滤波',
    'automix.chip5': '延迟与混响',
    'automix.chip6': '智能交叉淡化',
    'automix.btn': '观看完整演示',
    'automix.aria.play': '播放 AutoMix 演示视频',
    'automix.dialog.title': 'AutoMix 演示',
    'automix.close': '关闭',

    'os.title': '开源且自由',
    'os.body': 'Project Carminium 使用 LGPL v3 开源，任何人都可以将自己许的愿成为现实放入 Carminium 中。自己动手试试看吧。',
    'os.chip1': 'LGPL v3',
    'os.chip2': 'GitHub',
    'os.chip3': '多语言界面',
    'os.chip4': '自由修改',
    'os.btn': '在 GitHub 上参与',
    'os.alt': 'Project Carminium 开源协作的分支示意图',

    'dl.title': '获取 Project Carminium',
    'dl.body': '基于强大的 Electron 跨平台框架和 Zig 语言强大的跨平台兼容性，Project Carminium 得以在近乎任何平台上运行，在 GitHub 上获取吧！',
    'dl.btn': '在 GitHub 上获取',
    'dl.label': '版本信息',

    'footer.credits': '由 <strong>玄坂佐祐理</strong> 设计和主要开发，<strong>AstrZero</strong> 参与维护。<strong>YUNOFACTORY</strong> 进行设计。',
    'footer.legal': 'Apple Music 是美国苹果公司的商标。软件需至少配置一项音源才能使用。',

    'encore.aria': '隐藏曲目',
    'encore.eyebrow': '隐藏曲目 · 已解锁',
    'encore.artist': 'Project Carminium — 给找到彩蛋的你',
    'encore.close': '关闭隐藏曲目',
  },

  en: {
    'meta.title': 'Project Carminium — Tuned to You',
    'meta.desc': 'A purely local and Navidrome music player, inspired by Material You Expressive.',
    'nav.main': 'Main navigation',
    'nav.features': 'Features',
    'nav.automix': 'AutoMix',
    'nav.opensource': 'Open Source',
    'nav.get': 'Get',
    'nav.lang': 'Switch language',
    'lang.menu': 'Choose language',

    'hero.title': 'Tuned to <span class="accent">you</span>.',
    'hero.sub': 'A purely local and Navidrome music player, inspired by Material&nbsp;You&nbsp;Expressive.',
    'hero.cta.primary': 'Get Project Carminium',
    'hero.cta.secondary': 'Explore features',
    'hero.support': 'Available for&nbsp;&nbsp;<strong>Windows / macOS / Linux</strong>',

    'section.aside': 'Sources<span class="sep">/</span>Design<span class="sep">/</span>Experience',

    'c1.title': '<span class="nb">Local files and streaming,</span><span class="nb">side by side.</span>',
    'c1.body': 'Project Carminium supports unlimited streaming servers (as long as your machine can keep up) alongside local sources, with special support for importing and playing osu! beatmap libraries.',
    'c1.chip1': 'Local files',
    'c1.chip2': 'osu! library',
    'c1.chip3': 'Navidrome',
    'c1.chip4': 'Subsonic',
    'c1.chip5': 'WebDAV',
    'c1.chip6': 'SMB',
    'c1.alt': 'Real Project Carminium screenshot: Discover page with featured picks, daily mixes and the bottom player bar',

    'c2.title': 'A design of its own.',
    'c2.body': 'Rooted in Material You Expressive — and then some. Fluid backgrounds and other touches borrowed from familiar music apps make switching over effortless.',
    'c2.chip1': 'Material You Expressive',
    'c2.chip2': 'Fluid background',
    'c2.chip3': 'Content-based color',
    'c2.chip4': 'Blurred cover art',
    'c2.chip5': 'Custom fonts',
    'c2.chip6': 'Desktop lyrics',
    'c2.alt': 'Real Project Carminium screenshot: full-window Now Playing view with album art, lyrics and controls',

    'automix.title': 'AutoMix,<br/>far ahead.',
    'automix.body': 'An AutoMix experience remarkably close to Apple Music, bringing seamless transitions to local listeners too.',
    'automix.chip1': 'Beat matching',
    'automix.chip2': 'In/out points',
    'automix.chip3': 'Tempo flex',
    'automix.chip4': 'Transition filtering',
    'automix.chip5': 'Delay &amp; reverb',
    'automix.chip6': 'Smart crossfade',
    'automix.btn': 'Watch full demo',
    'automix.aria.play': 'Play the AutoMix demo video',
    'automix.dialog.title': 'AutoMix demo',
    'automix.close': 'Close',

    'os.title': 'Open source, wide open.',
    'os.body': 'Project Carminium is open source under LGPL v3. Anyone can turn the wish they wished into reality inside Carminium. Give it a try yourself.',
    'os.chip1': 'LGPL v3',
    'os.chip2': 'GitHub',
    'os.chip3': 'Multilingual UI',
    'os.chip4': 'Free to modify',
    'os.btn': 'Join in on GitHub',
    'os.alt': 'Branching diagram illustrating open-source collaboration on Project Carminium',

    'dl.title': 'Get Project Carminium',
    'dl.body': 'Powered by the robust Electron framework and Zig’s strong cross-platform compatibility, Project Carminium runs on virtually any platform. Get it on GitHub!',
    'dl.btn': 'Get it on GitHub',
    'dl.label': 'Version info',

    'footer.credits': 'Designed and led development by <strong>玄坂佐祐理</strong>; maintained with <strong>AstrZero</strong>. Design by <strong>YUNOFACTORY</strong>.',
    'footer.legal': 'Apple Music is a trademark of Apple Inc. At least one source must be configured to use the software.',

    'encore.aria': 'Hidden track',
    'encore.eyebrow': 'Hidden track · Unlocked',
    'encore.artist': 'Project Carminium — for whoever found this',
    'encore.close': 'Close hidden track',
  },

  ja: {
    'meta.title': 'Project Carminium — 別格の音楽。',
    'meta.desc': 'ローカルと Navidrome に特化した純粋な音楽プレイヤー。Material You Expressive に着想を得て。',
    'nav.main': 'メインナビゲーション',
    'nav.features': '機能',
    'nav.automix': 'AutoMix',
    'nav.opensource': 'オープンソース',
    'nav.get': '入手',
    'nav.lang': '言語を切り替え',
    'lang.menu': '言語を選択',

    'hero.title': '別格の<span class="accent">音</span>楽。',
    'hero.sub': 'ローカルと Navidrome に特化した音楽プレイヤー。Material&nbsp;You&nbsp;Expressive に着想を得た。',
    'hero.cta.primary': 'Project Carminium を入手',
    'hero.cta.secondary': '機能を見る',
    'hero.support': '対応&nbsp;&nbsp;<strong>Windows / macOS / Linux</strong>',

    'section.aside': 'ソース<span class="sep">/</span>デザイン<span class="sep">/</span>体験',

    'c1.title': '<span class="nb">ローカルも自前ストリーミングも、</span><span class="nb">ひとつに。</span>',
    'c1.body': 'Project Carminium は無制限のストリーミングサーバー（端末が耐えられる限り）とローカル音源に対応。osu! ビートマップライブラリのインポートと再生にも特に対応しています。',
    'c1.chip1': 'ローカル音源',
    'c1.chip2': 'osu! ライブラリ',
    'c1.chip3': 'Navidrome',
    'c1.chip4': 'Subsonic',
    'c1.chip5': 'WebDAV',
    'c1.chip6': 'SMB',
    'c1.alt': 'Project Carminium の実際のスクリーンショット：ディスカバーページ（今日のピックアップ、デイリーミックス、下部のプレイヤーバー）',

    'c2.title': '唯一無二のデザイン。',
    'c2.body': 'Material You Expressive から始まり、それだけにとどまらない。他の音楽アプリにあるフルード背景などを取り入れ、乗り換えもスムーズに。',
    'c2.chip1': 'Material You Expressive',
    'c2.chip2': 'フルード背景',
    'c2.chip3': 'コンテンツカラー',
    'c2.chip4': 'ぼかしジャケット',
    'c2.chip5': 'カスタムフォント',
    'c2.chip6': 'デスクトップ歌詞',
    'c2.alt': 'Project Carminium の実際のスクリーンショット：フルウィンドウの再生中ページ（ジャケット、歌詞、コントロール）',

    'automix.title': '最先端の<br/>AutoMix。',
    'automix.body': 'Apple Music に限りなく近い AutoMix 体験。ローカルユーザーでも、ストリーミングと同じようなシームレスな聴き心地を。',
    'automix.chip1': 'ビートマッチング',
    'automix.chip2': 'イン・アウトポイント選択',
    'automix.chip3': 'テンポ可変',
    'automix.chip4': 'トランジションフィルター',
    'automix.chip5': 'ディレイ＆リバーブ',
    'automix.chip6': 'スマートクロスフェード',
    'automix.btn': 'フルデモを見る',
    'automix.aria.play': 'AutoMix のデモ動画を再生',
    'automix.dialog.title': 'AutoMix デモ',
    'automix.close': '閉じる',

    'os.title': 'オープンソースで、自由に',
    'os.body': 'Project Carminium は LGPL v3 でオープンソース化。誰でも自分の願いを現実にして Carminium に加えることができます。ぜひご自分で試してみてください。',
    'os.chip1': 'LGPL v3',
    'os.chip2': 'GitHub',
    'os.chip3': '多言語 UI',
    'os.chip4': '自由に改造',
    'os.btn': 'GitHub で参加する',
    'os.alt': 'Project Carminium のオープンソース協働を表すブランチ図',

    'dl.title': 'Project Carminium を入手',
    'dl.body': '強力な Electron フレームワークと Zig の優れたクロスプラットフォーム互換性により、Project Carminium はほぼあらゆるプラットフォームで動作します。GitHub から入手しましょう！',
    'dl.btn': 'GitHub で入手する',
    'dl.label': 'バージョン情報',

    'footer.credits': '<strong>玄坂佐祐理</strong> が設計と主要開発、<strong>AstrZero</strong> がメンテナンス。<strong>YUNOFACTORY</strong> がデザイン。',
    'footer.legal': 'Apple Music は米国 Apple Inc. の商標です。ソフトウェアを使うには少なくとも 1 つのソースを設定する必要があります。',

    'encore.aria': '隠しトラック',
    'encore.eyebrow': '隠しトラック · 解放',
    'encore.artist': 'Project Carminium — 見つけてくれたあなたへ',
    'encore.close': '隠しトラックを閉じる',
  },
};

function normalize(code) {
  if (!code) return null;
  const c = String(code).toLowerCase();
  if (c.startsWith('zh')) return 'zh-CN';
  if (c.startsWith('en')) return 'en';
  if (c.startsWith('ja')) return 'ja';
  return null;
}

function setMeta(name, content) {
  const el = document.querySelector(`meta[name="${name}"]`);
  if (el && content != null) el.setAttribute('content', content);
}

export function applyLang(code) {
  const lang = DICT[code] ? code : 'zh-CN';
  const dict = DICT[lang];
  const root = document.documentElement;

  root.lang = lang;
  document.title = dict['meta.title'];
  setMeta('description', dict['meta.desc']);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const v = dict[el.dataset.i18nHtml];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const v = dict[el.dataset.i18nAria];
    if (v != null) el.setAttribute('aria-label', v);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const v = dict[el.dataset.i18nAlt];
    if (v != null) el.setAttribute('alt', v);
  });

  const meta = LANGS.find((l) => l.code === lang) || LANGS[0];
  document.querySelectorAll('[data-lang-label]').forEach((el) => { el.textContent = meta.short; });
  document.querySelectorAll('.lang__item').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.lang === lang));
  });

  try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
}

function initSwitcher() {
  const rootEl = document.querySelector('[data-lang-root]');
  if (!rootEl) return;
  const toggle = rootEl.querySelector('[data-lang-toggle]');
  const menu = rootEl.querySelector('.lang__menu');
  const items = Array.from(rootEl.querySelectorAll('.lang__item'));
  if (!toggle || !menu || !items.length) return;

  const setOpen = (open, focusSelected = false) => {
    rootEl.classList.toggle('is-open', open);
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open && focusSelected) {
      const sel = items.find((i) => i.getAttribute('aria-selected') === 'true') || items[0];
      sel.focus();
    }
  };

  toggle.addEventListener('click', () => setOpen(menu.hidden, false));
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true, true);
    }
  });

  items.forEach((item, i) => {
    item.addEventListener('click', (e) => {
      applyLang(item.dataset.lang);
      setOpen(false, false);
      // 仅键盘选择时把焦点还给按钮（避免鼠标点击后出现焦点环）
      if (e.detail === 0) toggle.focus();
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
    });
  });

  document.addEventListener('pointerdown', (e) => {
    if (!menu.hidden && !rootEl.contains(e.target)) setOpen(false, false);
  });
  rootEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      e.stopPropagation();
      setOpen(false, false);
      toggle.focus();
    }
  });
  rootEl.addEventListener('focusout', (e) => {
    if (!menu.hidden && e.relatedTarget && !rootEl.contains(e.relatedTarget)) setOpen(false, false);
  });
}

export function initI18n() {
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch {}
  const initial = normalize(saved) || normalize(navigator.language) || 'zh-CN';
  applyLang(initial);
  initSwitcher();
}
