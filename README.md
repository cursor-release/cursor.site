# cursor.site

Official website for [Cursor](https://cursor.elonehoo.me) — a fast, native macOS code editor built with SwiftUI and AppKit.

Built with **Astro 5**, **Tailwind CSS v4**, and self-hosted variable typography (`Geist`, `Manrope`, and `Geist Mono`), featuring:

- **Architectural concrete-charcoal blueprint design** with hairline drafting grid, monochrome ASCII skyline hero, vertical tick-bar metrics, and full-width ASCII halftone `Cursor` footer
- **Real `Cursor.app` Light & Dark screenshots** captured natively on macOS across Swift, Liquid Glass, TypeScript, Markdown, Workspace Symbols, ShikiSwift 8-language grid, LSP Marketplace, Fonts & Colors, and General Settings — with live Dark/Light screenshot switching
- **Offline Shiki language & theme matrix** covering all 37 bundled languages, 10 adaptive Light/Dark theme pairs, and 65 bundled Shiki themes
- **LSP Mode & Marketplace** catalog synced with Cursor's 6 built-in servers and 6 Marketplace packages
- **Searchable 20-binding keyboard shortcuts** and a native `<dialog>` **`⌘P` Command Palette**
- **Automatic GitHub Releases integration** (`cursor-release/release`) with SHA-256 checksums and Sparkle `appcast.xml` feed links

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

Deployed to Vercel and bound to **`https://cursor.elonehoo.me`**. `pnpm build` outputs a pure static site to `dist/`.

## License

MIT License — see [LICENSE](LICENSE).
