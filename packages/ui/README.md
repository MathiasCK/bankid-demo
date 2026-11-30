# 🎨 @bankid-demo/ui

The design tokens every surface in the monorepo styles against. One file, no build step, no components. See the [root README](../../README.md) for setup.

## 📁 Structure

```
src/
└── tokens.css    # 🎨 a single Tailwind v4 @theme block
```

The package ships raw CSS — `exports` points straight at the source, so there is nothing to compile and nothing to keep in sync.

## 🧩 Usage

Import it after Tailwind itself:

```css
@import "tailwindcss";
@import "@bankid-demo/ui/tokens.css";
```

Tailwind generates utilities from the token names, so `--color-heading` becomes `text-heading`, `bg-heading`, `border-heading`, and so on.

## 🎨 Tokens

A neutral grayscale scale, plus the one brand colour carried over from the original app.

| Token                    | Value                         | Used for             |
| ------------------------ | ----------------------------- | -------------------- |
| `--color-canvas`         | `#fafafa`                     | Page background      |
| `--color-surface`        | `#ffffff`                     | Cards, inputs        |
| `--color-subtle`         | `#f5f5f5`                     | Quieter surfaces     |
| `--color-border`         | `#e5e5e5`                     | Default borders      |
| `--color-border-strong`  | `#d4d4d4`                     | Hovered borders      |
| `--color-muted`          | `#a3a3a3`                     | Least prominent text |
| `--color-secondary`      | `#737373`                     | Secondary text       |
| `--color-body`           | `#525252`                     | Body text            |
| `--color-heading`        | `#171717`                     | Headings             |
| `--color-ink`            | `#0a0a0a`                     | Active states        |
| `--color-brand`          | `#6577b3`                     | BankID button, links |
| `--color-brand-strong`   | `#52629a`                     | Brand hover          |
| `--color-brand-contrast` | `#ffffff`                     | Text on brand        |
| `--radius-control`       | `8px`                         | Buttons, inputs      |
| `--radius-card`          | `12px`                        | Cards, containers    |
| `--shadow-card`          | `0 1px 3px rgb(0 0 0 / 0.04)` | Raised surfaces      |
| `--shadow-focus`         | `0 0 0 3px rgb(0 0 0 / 0.05)` | Focus rings          |

## ⚠️ Traps

- **Unused tokens are not emitted.** Tailwind v4 tree-shakes the theme, so a token referenced by no utility and no `var()` simply will not appear in the built CSS. That is working as intended, not a broken import.
- **Biome needs `css.parser.tailwindDirectives`** to parse `@theme` at all. It is already set in [`biome.json`](../../biome.json); without it the formatter aborts on this file.
