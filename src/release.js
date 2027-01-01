// ===== 真实 GitHub 版本识别 =====
// 从 GitHub Releases API 读取最新正式版与各平台最近一次带安装包的版本，
// 写入下载卡片的版本号，并把链接指向对应 Release；失败时保留 HTML 里的兜底版本与 /releases/latest。

const REPO = 'Sayuri-Genzaka/Project-Carminium';
const API = `https://api.github.com/repos/${REPO}/releases?per_page=30`;
const LATEST_URL = `https://github.com/${REPO}/releases/latest`;
const CACHE_KEY = 'carminium.release';
const CACHE_TTL = 10 * 60 * 1000;

// 安装包文件名匹配（依据实际 Release 资产命名：Carminium-x.y.z-windows-x64-setup.exe / macos-arm64.dmg / linux-x64.AppImage）
const PLATFORM_ASSET = {
  windows: /(windows|win32|win64|\.exe$)/i,
  macos: /(macos|darwin|osx|\.dmg$)/i,
  linux: /(linux|\.appimage$|\.deb$|\.rpm$)/i,
};

function cleanVersion(tag) {
  return String(tag || '').trim().replace(/^v/i, '');
}

function summarize(releases) {
  const usable = releases.filter((r) => r && !r.draft && r.published_at !== null);
  if (!usable.length) return null;
  const stable = usable.filter((r) => !r.prerelease);
  const pool = stable.length ? stable : usable;
  const latest = pool[0];

  const platforms = {};
  for (const key of Object.keys(PLATFORM_ASSET)) {
    const match = usable.find((r) => (r.assets || []).some((a) => PLATFORM_ASSET[key].test(a.name || '')));
    if (match) {
      platforms[key] = {
        version: cleanVersion(match.tag_name),
        url: match.html_url || LATEST_URL,
      };
    }
  }
  return {
    latest: {
      version: cleanVersion(latest.tag_name),
      url: latest.html_url || LATEST_URL,
    },
    platforms,
  };
}

function readCache() {
  try {
    const raw = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (raw && raw.data && Date.now() - raw.at < CACHE_TTL) return raw.data;
  } catch {}
  return null;
}

function writeCache(data) {
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch {}
}

async function fetchReleases() {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
  try {
    const res = await fetch(API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: ctrl ? ctrl.signal : undefined,
    });
    if (!res.ok) throw new Error('GitHub API ' + res.status);
    const list = await res.json();
    if (!Array.isArray(list)) throw new Error('Unexpected response');
    return summarize(list);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function applyReleaseInfo(info) {
  if (!info) return;

  document.querySelectorAll('[data-release-latest]').forEach((a) => {
    if (info.latest && info.latest.url) a.href = info.latest.url;
  });

  document.querySelectorAll('[data-release-card]').forEach((card) => {
    const key = card.dataset.releaseCard;
    const item = info.platforms && info.platforms[key];
    if (!item) return;
    if (item.url) card.href = item.url;
    const ver = card.querySelector('[data-release-version]');
    if (ver && item.version) ver.textContent = item.version;
  });
}

export async function initReleaseInfo() {
  const hasTargets = document.querySelector('[data-release-card], [data-release-latest]');
  if (!hasTargets) return;

  const cached = readCache();
  if (cached) {
    applyReleaseInfo(cached);
    return;
  }

  try {
    const info = await fetchReleases();
    if (!info) return;
    writeCache(info);
    applyReleaseInfo(info);
  } catch {
    // 网络不可达 / 触发限流时静默回退到静态版本号与 releases/latest 链接
  }
}
