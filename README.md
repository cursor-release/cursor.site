# cursor.site

Official website for [Cursor](https://github.com/cursor-release/release) — a fast, native macOS code editor built with SwiftUI and AppKit.

Built with **Astro 5**, **Tailwind CSS v4**, and self-hosted variable typography (`Geist` + `Geist Mono`), featuring:

- **Full-bleed atmospheric sky & Liquid Glass hero** with seamless Light (daylight cumulus sky) and Dark (twilight obsidian) appearances
- **Real Cursor.app Light & Dark screenshots** captured natively on macOS across Swift, Liquid Glass, TypeScript, Markdown, Workspace Symbols, LSP Marketplace, Fonts & Colors, and General Settings
- **Offline Shiki language explorer** covering all 37 bundled languages + 10 adaptive themes + 65 bundled Shiki themes
- **LSP Mode & Marketplace** catalog synced with Cursor's built-in servers and `lsp-marketplace.json`
- **Editorial story walkthroughs**, hairline architecture grid, searchable keyboard shortcuts, and a native `<dialog>` **`⌘P` Command Palette**
- **Automatic GitHub Releases integration** (`cursor-release/release`) with SHA-256 checksums and Sparkle feed links

## Development

```sh
pnpm install
pnpm dev
```

## Build & Type Check

```sh
pnpm check
pnpm build
pnpm preview
```

## Deployment

`pnpm build` outputs a pure static site to `dist/`, ready to deploy on **Cloudflare Pages / Workers**, **GitHub Pages**, or **Vercel**.

## License

MIT License — see [LICENSE](LICENSE).
