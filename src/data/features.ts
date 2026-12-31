export interface LanguageGroup {
  id: string;
  label: string;
  languages: string[];
}

/**
 * Exact 37 languages bundled offline in Cursor via ShikiSwift (SyntaxLanguage.swift).
 */
export const LANGUAGE_GROUPS: LanguageGroup[] = [
  {
    id: 'systems',
    label: 'Systems & Native',
    languages: ['Swift', 'Rust', 'Go', 'C', 'C++', 'Objective-C', 'C#', 'Java', 'Kotlin', 'Dart'],
  },
  {
    id: 'web',
    label: 'Web & UI',
    languages: ['TypeScript', 'JavaScript', 'TSX', 'JSX', 'Vue', 'Svelte', 'HTML', 'CSS', 'SCSS', 'Sass', 'Less'],
  },
  {
    id: 'scripting',
    label: 'Scripting & Query',
    languages: ['Python', 'Ruby', 'PHP', 'Shell', 'SQL'],
  },
  {
    id: 'data',
    label: 'Docs, Config & DevOps',
    languages: [
      'Markdown',
      'MDX',
      'JSON',
      'JSONC',
      'JSON5',
      'YAML',
      'TOML',
      'XML',
      'Dockerfile',
      'Makefile',
      'Diff',
    ],
  },
];

export const TOTAL_LANGUAGE_COUNT = LANGUAGE_GROUPS.reduce(
  (sum, group) => sum + group.languages.length,
  0
);

export interface LspServerItem {
  name: string;
  binary: string;
  languages: string[];
  kind: 'built-in' | 'marketplace';
  packageName?: string;
}

export const BUILTIN_LSP_SERVERS: LspServerItem[] = [
  {
    name: 'Swift',
    binary: 'sourcekit-lsp',
    languages: ['Swift'],
    kind: 'built-in',
  },
  {
    name: 'TypeScript & JavaScript',
    binary: 'typescript-language-server',
    languages: ['TypeScript', 'JavaScript', 'TSX', 'JSX'],
    kind: 'built-in',
  },
  {
    name: 'Rust',
    binary: 'rust-analyzer',
    languages: ['Rust'],
    kind: 'built-in',
  },
  {
    name: 'Python',
    binary: 'pyright-langserver',
    languages: ['Python'],
    kind: 'built-in',
  },
  {
    name: 'C, C++ & Objective-C',
    binary: 'clangd',
    languages: ['C', 'C++', 'Objective-C'],
    kind: 'built-in',
  },
  {
    name: 'Go',
    binary: 'gopls',
    languages: ['Go'],
    kind: 'built-in',
  },
];

export const MARKETPLACE_LSP_SERVERS: LspServerItem[] = [
  {
    name: 'YAML',
    binary: 'yaml-language-server',
    languages: ['yaml', 'yml'],
    kind: 'marketplace',
    packageName: 'yaml-language-server@2.0.0',
  },
  {
    name: 'JSON & JSONC',
    binary: 'vscode-json-language-server',
    languages: ['json', 'jsonc'],
    kind: 'marketplace',
    packageName: 'vscode-langservers-extracted@4.10.0',
  },
  {
    name: 'HTML',
    binary: 'vscode-html-language-server',
    languages: ['html', 'htm'],
    kind: 'marketplace',
    packageName: 'vscode-langservers-extracted@4.10.0',
  },
  {
    name: 'CSS, SCSS & Less',
    binary: 'vscode-css-language-server',
    languages: ['css', 'scss', 'less'],
    kind: 'marketplace',
    packageName: 'vscode-langservers-extracted@4.10.0',
  },
  {
    name: 'Dockerfile',
    binary: 'docker-langserver',
    languages: ['dockerfile', 'containerfile'],
    kind: 'marketplace',
    packageName: 'dockerfile-language-server-nodejs@0.15.0',
  },
  {
    name: 'Bash',
    binary: 'bash-language-server',
    languages: ['sh', 'bash'],
    kind: 'marketplace',
    packageName: 'bash-language-server@5.8.1',
  },
];

export interface ShortcutItem {
  keys: string[];
  altKeys?: string[];
  action: string;
  category: 'navigation' | 'panes' | 'editing' | 'git-preview';
}

export const KEYBOARD_SHORTCUTS: ShortcutItem[] = [
  { keys: ['⌘', 'P'], action: 'Quick Open files or jump to line', category: 'navigation' },
  { keys: ['⇧', '⌘', 'P'], action: 'Command Palette', category: 'navigation' },
  { keys: ['⌘', 'T'], altKeys: ['⌘', 'P', '#'], action: 'Go to Symbol in Workspace', category: 'navigation' },
  { keys: ['⇧', '⌘', 'F'], action: 'Find in Project', category: 'navigation' },
  { keys: ['⌥', '⌘', 'J'], action: 'Filter files in the tree', category: 'navigation' },
  { keys: ['⌘', 'L'], action: 'Go to Line', category: 'navigation' },
  { keys: ['⌃', '⌘', 'S'], action: 'Show or hide the sidebar', category: 'panes' },
  { keys: ['⌃', 'Tab'], altKeys: ['⇧', '⌘', ']'], action: 'Select next or previous tab', category: 'panes' },
  { keys: ['⌘', 'D'], altKeys: ['⇧', '⌘', 'D'], action: 'Split editor right or downwards', category: 'panes' },
  { keys: ['⌥', '⌘', '→'], altKeys: ['⌥', '⌘', '←'], action: 'Focus next or previous pane', category: 'panes' },
  { keys: ['⌃', '⌘', 'W'], action: 'Close pane, keeping its tabs', category: 'panes' },
  { keys: ['⌘', '/'], action: 'Toggle comment', category: 'editing' },
  { keys: ['⌥', '↑'], altKeys: ['⌥', '↓'], action: 'Move lines up or down', category: 'editing' },
  { keys: ['⇧', '⌥', '↑'], altKeys: ['⇧', '⌥', '↓'], action: 'Duplicate lines up or down', category: 'editing' },
  { keys: ['⌥', '⌘', '↑'], altKeys: ['⌥', '⌘', '↓'], action: 'Add cursor above or below', category: 'editing' },
  { keys: ['⌥', '⌘', 'I'], action: 'Show invisible characters', category: 'editing' },
  { keys: ['⌥', 'Z'], action: 'Toggle word wrap', category: 'editing' },
  { keys: ['⌘', '+'], altKeys: ['⌘', '−', '⌘', '0'], action: 'Increase, decrease, or reset font size', category: 'editing' },
  { keys: ['⌃', '⇧', 'G'], action: 'Open Source Control & diffs', category: 'git-preview' },
  { keys: ['⇧', '⌘', 'V'], action: 'Toggle Markdown, CSV, or HTML preview', category: 'git-preview' },
];

export const OPEN_SOURCE_CREDITS = [
  { name: 'ShikiSwift', url: 'https://github.com/cursor-release/shiki-swift' },
  { name: 'swift-markdown', url: 'https://github.com/swiftlang/swift-markdown' },
  { name: 'swift-cmark', url: 'https://github.com/swiftlang/swift-cmark' },
  { name: 'Sparkle', url: 'https://sparkle-project.org' },
  { name: 'Catppuccin Icons', url: 'https://github.com/catppuccin/vscode-icons' },
  { name: 'lsp-framework', url: 'https://github.com/cursor-release/lsp-framework' },
] as const;
