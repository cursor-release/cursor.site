export interface ReleaseAsset {
  name: string;
  size: number;
  url: string;
  sha256?: string;
}

export interface ReleaseInfo {
  tag: string;
  version: string;
  name: string;
  publishedAt: string;
  url: string;
  notes: string;
  dmgUrl: string;
  dmgName: string;
  dmgSizeBytes: number;
  dmgSizeLabel: string;
  dmgSha256: string;
  sha256Url: string;
  appcastUrl: string;
}

export const SITE = {
  name: 'Cursor',
  tagline: 'A fast, native macOS code editor built with SwiftUI and AppKit.',
  description:
    'Cursor is a fast, lightweight, native macOS code editor built with SwiftUI and AppKit. Open a folder, jump across files and symbols, review Git changes, and preview Markdown, HTML, CSV, images, PDFs, and video in a Liquid Glass workspace.',
  url: 'https://cursor.elonehoo.me',
  orgUrl: 'https://github.com/cursor-release',
  releasesUrl: 'https://github.com/cursor-release/release/releases',
  releaseRepoUrl: 'https://github.com/cursor-release/release',
  siteRepoUrl: 'https://github.com/cursor-release/cursor.site',
  lspMarketplaceUrl: 'https://github.com/cursor-release/lsp-marketplace',
  lspSubmitUrl: 'https://github.com/cursor-release/lsp-marketplace#adding-a-server',
  shikiSwiftUrl: 'https://github.com/cursor-release/shiki-swift/tree/cursor/incremental-highlighting',
  lspFrameworkUrl: 'https://github.com/cursor-release/lsp-framework',
  appcastUrl: 'https://github.com/cursor-release/release/releases/latest/download/appcast.xml',
  requirements: 'Apple silicon · macOS 15+ · Liquid Glass on macOS 26+',
  license: 'MIT License',
} as const;

export const FALLBACK_RELEASES: ReleaseInfo[] = [
  {
    tag: 'v0.0.2',
    version: '0.0.2',
    name: 'Cursor 0.0.2',
    publishedAt: '2026-12-31T06:45:51Z',
    url: 'https://github.com/cursor-release/release/releases/tag/v0.0.2',
    notes:
      'Signed and notarized Apple silicon build for macOS 15 or later with Liquid Glass on macOS 26, offline Shiki incremental highlighting, LSP Mode & Marketplace, Git Source Control, live Markdown/CSV/HTML previews, and Sparkle auto-updates.',
    dmgUrl: 'https://github.com/cursor-release/release/releases/download/v0.0.2/Cursor-0.0.2.dmg',
    dmgName: 'Cursor-0.0.2.dmg',
    dmgSizeBytes: 12578946,
    dmgSizeLabel: '12.6 MB',
    dmgSha256: 'df0c0824d40af1177fef89dc79139d076f74d542d0afd84f0111669db4e42f9a',
    sha256Url:
      'https://github.com/cursor-release/release/releases/download/v0.0.2/Cursor-0.0.2.dmg.sha256',
    appcastUrl: 'https://github.com/cursor-release/release/releases/download/v0.0.2/appcast.xml',
  },
  {
    tag: 'v0.0.1',
    version: '0.0.1',
    name: 'Cursor 0.0.1',
    publishedAt: '2026-12-31T04:45:55Z',
    url: 'https://github.com/cursor-release/release/releases/tag/v0.0.1',
    notes:
      'Initial signed and notarized public release of Cursor for Apple silicon Macs with Sparkle update feed.',
    dmgUrl: 'https://github.com/cursor-release/release/releases/download/v0.0.1/Cursor-0.0.1.dmg',
    dmgName: 'Cursor-0.0.1.dmg',
    dmgSizeBytes: 12542100,
    dmgSizeLabel: '12.5 MB',
    dmgSha256: '',
    sha256Url:
      'https://github.com/cursor-release/release/releases/download/v0.0.1/Cursor-0.0.1.dmg.sha256',
    appcastUrl: 'https://github.com/cursor-release/release/releases/download/v0.0.1/appcast.xml',
  },
];

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '12.6 MB';
  const mb = bytes / 1_000_000;
  return `${mb.toFixed(1)} MB`;
}

export function formatReleaseDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
  digest?: string | null;
}

interface GitHubRelease {
  tag_name: string;
  name: string;
  published_at: string;
  html_url: string;
  body?: string;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubAsset[];
}

export async function fetchReleases(): Promise<ReleaseInfo[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch('https://api.github.com/repos/cursor-release/release/releases?per_page=10', {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'cursor-site-build',
      },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) return FALLBACK_RELEASES;
    const raw = (await res.json()) as GitHubRelease[];
    const mapped = raw
      .filter((r) => !r.draft)
      .map((r): ReleaseInfo | null => {
        const dmg = r.assets.find((a) => a.name.endsWith('.dmg'));
        if (!dmg) return null;
        const shaAsset = r.assets.find((a) => a.name.endsWith('.dmg.sha256'));
        const appcast = r.assets.find((a) => a.name === 'appcast.xml');
        const version = r.tag_name.replace(/^v/, '');
        const fallback = FALLBACK_RELEASES.find((f) => f.tag === r.tag_name);
        const rawDigest = dmg.digest?.replace(/^sha256:/, '') ?? fallback?.dmgSha256 ?? '';

        return {
          tag: r.tag_name,
          version,
          name: r.name || `Cursor ${version}`,
          publishedAt: r.published_at,
          url: r.html_url,
          notes:
            fallback?.notes ||
            r.body?.replace(/^#+\s.*$/gm, '').trim() ||
            `Cursor ${version} for Apple silicon Macs running macOS 15 or later.`,
          dmgUrl: dmg.browser_download_url,
          dmgName: dmg.name,
          dmgSizeBytes: dmg.size,
          dmgSizeLabel: formatBytes(dmg.size),
          dmgSha256: rawDigest,
          sha256Url: shaAsset?.browser_download_url ?? `${dmg.browser_download_url}.sha256`,
          appcastUrl: appcast?.browser_download_url ?? SITE.appcastUrl,
        };
      })
      .filter((item): item is ReleaseInfo => item !== null);

    return mapped.length > 0 ? mapped : FALLBACK_RELEASES;
  } catch {
    return FALLBACK_RELEASES;
  }
}
