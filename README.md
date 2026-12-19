# Eleventy + Tailwind CSS v4 Starter

[![Eleventy](https://img.shields.io/badge/Eleventy-3.x-1a1a1a?logo=eleventy)](https://www.11ty.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.19-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-10-ffca28?logo=pnpm&logoColor=black)](https://pnpm.io/)

A clean, minimal boilerplate for building static websites with **Eleventy 3**, **Tailwind CSS v4**, and **Nunjucks**.
Templates live in plain `.html` files with front matter, Tailwind is compiled in parallel with Eleventy during
development, and production builds emit minified CSS ready for any static host.

The starter intentionally ships with a minimal skeleton: a base layout, placeholder header/footer partials, a demo home
page, and a test favicon. A self-hosted Nunito font is included as a working example; project-specific images and page
content are not included — add what you need for each new project.

The production build in `dist/` is a clean, self-contained HTML template: formatted HTML, minified CSS, and copied
assets. It can be opened directly, deployed as a static site, or integrated into Laravel or Symfony.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Creating a New Project](#creating-a-new-project)
- [Project Structure](#project-structure)
  - [Where to put files](#where-to-put-files)
- [How It Works](#how-it-works)
  - [Eleventy configuration](#eleventy-configuration)
  - [Tailwind CSS and theme](#tailwind-css-and-theme)
  - [Prettier and Tailwind class sorting](#prettier-and-tailwind-class-sorting)
  - [Editor integration (Zed)](#editor-integration-zed)
- [How To Guides](#how-to-guides)
  - [Add a new page](#add-a-new-page)
  - [Add a partial](#add-a-partial)
  - [Use images and static assets](#use-images-and-static-assets)
  - [Add custom JavaScript](#add-custom-javascript)
  - [Add or change fonts](#add-or-change-fonts)
  - [Customize the Tailwind theme](#customize-the-tailwind-theme)
  - [Change the dev server port or network exposure](#change-the-dev-server-port-or-network-exposure)
  - [Replace the test favicon](#replace-the-test-favicon)
- [Build Output and Deployment](#build-output-and-deployment)
- [Integrating with Laravel or Symfony](#integrating-with-laravel-or-symfony)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## Features

- **Eleventy 3** with the Nunjucks template engine — all templates use the `.html` extension with front matter.
- **Tailwind CSS v4** CSS-first setup (`@import 'tailwindcss'`), compiled with the standalone `@tailwindcss/cli`.
- **Parallel development workflow** — Eleventy dev server and Tailwind watcher run together with `pnpm dev`.
- **Minified CSS output** — Tailwind's `--minify` flag is used in both development watch and production builds.
- **Fast live reload** — templates and the generated `dist/css/style.css` are watched by the dev server.
- **Relative asset paths** — the `rootPath` Eleventy filter emits `../` prefixes for nested pages, so the site works via
  `file://`, from a domain root, or from a subpath.
- **LAN access for device testing** — the dev server prints local network URLs (`showAllHosts: true`) and listens on all
  interfaces.
- **Tailwind class sorting on save** — Prettier with `prettier-plugin-tailwindcss`, `prettier-plugin-classnames`, and
  `prettier-plugin-merge`.
- **Consistent generated HTML** — an Eleventy transform formats output HTML with the project Prettier configuration.
- **Proper test favicon** — generic placeholder `favicon.svg` + `favicon.ico` copied to `dist/` and linked in the base
  layout.
- **Self-hosted Nunito font** — woff2 files in `src/fonts/Nunito/` with `@font-face` rules in `src/css/style.css`.
- **Ready asset folders** — `src/fonts/`, `src/images/`, and `src/js/` are pre-created and copied to `dist/`
  automatically.
- **Clean HTML handoff** — `dist/` contains formatted HTML, minified CSS, and copied assets ready for integration into
  Laravel or Symfony.
- **Zed project settings** included (`.zed/settings.json`) for Prettier formatting on save.

## Tech Stack

| Tool                                                                                       | Version               | Role                                           |
| ------------------------------------------------------------------------------------------ | --------------------- | ---------------------------------------------- |
| [Eleventy](https://www.11ty.dev/)                                                          | 3.1.x                 | Static site generator                          |
| [Tailwind CSS](https://tailwindcss.com/)                                                   | 4.3.x                 | Utility-first CSS framework                    |
| [@tailwindcss/cli](https://www.npmjs.com/package/@tailwindcss/cli)                         | 4.3.x                 | CSS compiler and watcher                       |
| [Nunjucks](https://mozilla.github.io/nunjucks/)                                            | bundled with Eleventy | Templating engine                              |
| [Prettier](https://prettier.io/)                                                           | 3.10.x                | Code formatting and build-time HTML formatting |
| [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) | 0.8.x                 | Tailwind class sorting                         |
| [prettier-plugin-classnames](https://github.com/ony3000/prettier-plugin-classnames)        | 0.10.x                | Wrapping long `class` attributes               |
| [prettier-plugin-merge](https://github.com/ony3000/prettier-plugin-merge)                  | 0.10.x                | Sequentially merging Prettier plugins          |
| [npm-run-all](https://github.com/mysticatea/npm-run-all)                                   | 4.x                   | Running scripts in parallel or sequentially    |
| [pnpm](https://pnpm.io/)                                                                   | 10.33.x (pinned)      | Package manager                                |
| [Node.js](https://nodejs.org/)                                                             | >= 20.19              | Runtime                                        |

## Requirements

- **[Node.js](https://nodejs.org/) >= 20.19** — required by `prettier-plugin-tailwindcss` 0.8.x. Newer LTS releases are
  recommended.
- **[pnpm](https://pnpm.io/)** — the project pins `pnpm@10.33.3` via the `packageManager` field. If pnpm is missing,
  install it with the standalone installer or `npm install -g pnpm`.
- **Optional editor setup** — a project-level Zed configuration is included; any editor with Prettier support works as
  well.

> Note: Node.js 25+ no longer ships Corepack. If `pnpm` fails with an error like
> `Cannot find module .../corepack/dist/pnpm.js`, remove the old Corepack shims (`pnpm`, `pnpm.CMD`, `pnpm.ps1`) from
> your Node.js installation directory or install pnpm standalone; see [Troubleshooting](#troubleshooting).

## Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Start the development server

```bash
pnpm dev
```

This runs the Eleventy dev server and the Tailwind CSS watcher in parallel.

- Local URL: <http://localhost:8080>
- Network URL: Eleventy also prints one or more local network addresses, for example `http://192.168.1.100:8080/`. Open
  that address on any device connected to the same network to test the site.
- If port `8080` is already in use, Eleventy automatically retries the next ports (up to 10 attempts) and prints the
  actual URL.

Edits to templates trigger an Eleventy rebuild; edits to `src/css/style.css` trigger Tailwind to rebuild
`dist/css/style.css`, which also triggers a dev-server update.

### 3. Build for production

```bash
pnpm build
```

The production build:

1. Cleans `dist/` (removing stale files).
2. Compiles minified Tailwind CSS into `dist/css/style.css`.
3. Generates the static site into `dist/`.

## Scripts

| Command             | Description                                                    |
| ------------------- | -------------------------------------------------------------- |
| `pnpm dev`          | Start the Eleventy dev server and Tailwind watcher in parallel |
| `pnpm dev:11ty`     | Start only the Eleventy dev server (`eleventy --serve`)        |
| `pnpm dev:css`      | Watch Tailwind CSS and write minified output to `dist/css/`    |
| `pnpm build`        | Clean, build CSS, and generate the site into `dist/`           |
| `pnpm build:css`    | Build minified Tailwind CSS only                               |
| `pnpm build:11ty`   | Build the site with Eleventy only                              |
| `pnpm clean`        | Remove the `dist/` folder                                      |
| `pnpm format`       | Format the project with Prettier                               |
| `pnpm format:check` | Check formatting with Prettier (useful for CI)                 |

## Creating a New Project

Follow these steps to start a new project from this boilerplate.

### 1. Copy the boilerplate

**Option A — GitHub template.** If the repository is marked as a template, click **Use this template** on GitHub and
create a new repository.

**Option B — clone and reset Git history:**

```bash
git clone https://github.com/Denwebart/eleventy-starter.git my-project
cd my-project
rm -rf .git
git init
```

On Windows PowerShell, replace `rm -rf .git` with:

```powershell
Remove-Item -Recurse -Force .git
git init
```

You can also copy the folder manually, excluding `node_modules/`, `dist/`, and `.git/`.

### 2. Install dependencies

Requires Node.js >= 20.19 and pnpm.

```bash
pnpm install
```

### 3. Start the development server

```bash
pnpm dev
```

Open <http://localhost:8080>. Eleventy also prints local network URLs for testing on other devices.

### 4. Customize the project basics

- `package.json` — update `name`, `description`, and `keywords` (and `version` if needed).
- `src/_includes/layouts/base.html` — update `<html lang="...">` and the default `title`.
- `src/index.html` — replace the demo content with your home page.
- `src/favicon.svg` and `src/favicon.ico` — replace with your icons (keep the same file names) — see
  [Replace the test favicon](#replace-the-test-favicon).
- `src/fonts/Nunito/` — keep the example font or replace/remove it; update `@font-face`, `@layer base`, and
  `--font-sans` in `src/css/style.css` — see [Add or change fonts](#add-or-change-fonts).
- `src/css/style.css` — add your Tailwind theme tokens, utilities, and base styles.

### 5. Add pages, partials, and assets

- **Pages**: create `.html` files under `src/` (outside `_includes/`) with front matter:

  ```html
  ---
  layout: base.html
  title: About
  ---
  
  <section class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold">About</h1>
  </section>
  ```

- **Partials**: put reusable fragments in `src/_includes/partials/` and include them with
  `{% include "partials/hero.html" %}`.
- **Layouts**: put layouts in `src/_includes/layouts/` and reference them via front matter `layout: base.html`.
- **Assets**: put images in `src/images/`, scripts in `src/js/`, and fonts in `src/fonts/<Family>/` — passthrough copy
  is already configured. See [Where to put files](#where-to-put-files).

### 6. Build the project

```bash
pnpm build
```

The finished HTML template is written to `dist/`: formatted HTML, minified CSS, and copied assets. Run `pnpm format` to
format the source files with Prettier before committing.

### 7. Connect your own Git repository

If you removed the original `.git` directory:

```bash
git add .
git commit -m "Initial commit"
git remote add origin <your-repository-url>
git push -u origin main
```

## Project Structure

```text
.
├── .gitignore
├── .prettierignore
├── .prettierrc
├── .zed/
│   └── settings.json          # Project-level Zed settings (Prettier for HTML)
├── eleventy.config.js         # Eleventy configuration, filters, transforms
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
└── src/
    ├── _includes/
    │   ├── layouts/
    │   │   └── base.html      # Base HTML layout
    │   └── partials/
    │       ├── header.html    # Header placeholder partial
    │       └── footer.html    # Footer placeholder partial
    ├── css/
    │   └── style.css          # Tailwind CSS entry point
    ├── fonts/
    │   └── Nunito/            # Self-hosted Nunito font files (copied to dist/fonts/)
    ├── images/
    │   └── .gitkeep           # Put images here (copied to dist/images/)
    ├── js/
    │   └── .gitkeep           # Put custom scripts here (copied to dist/js/)
    ├── favicon.ico            # Test favicon (ICO fallback)
    ├── favicon.svg            # Test favicon (SVG)
    └── index.html             # Demo home page
```

### Where to put files

| What       | Put files in                         | Output                |
| ---------- | ------------------------------------ | --------------------- |
| Images     | `src/images/`                        | `dist/images/`        |
| Fonts      | `src/fonts/<Family>/`                | `dist/fonts/`         |
| JavaScript | `src/js/`                            | `dist/js/`            |
| CSS        | `src/css/style.css`                  | `dist/css/style.css`  |
| Pages      | `src/*.html`                         | `dist/`               |
| Partials   | `src/_includes/partials/`            | included into pages   |
| Layouts    | `src/_includes/layouts/`             | used via front matter |
| Favicon    | `src/favicon.svg`, `src/favicon.ico` | `dist/`               |

The `images` and `js` folders contain a `.gitkeep` placeholder so Git tracks the empty folders; `src/fonts/` includes
the Nunito font as a working example. Passthrough copy is already enabled for all three folders, and `.gitkeep` files
are not copied to `dist/`.

Generated output is written to `dist/` (ignored by Git):

```text
dist/
├── index.html
├── css/
│   └── style.css              # Minified Tailwind CSS
├── fonts/                     # Copied from src/fonts/ (Nunito included)
├── images/                    # Created when src/images/ has files
├── js/                        # Created when src/js/ has files
├── favicon.ico
└── favicon.svg
```

## How It Works

### Eleventy configuration

`eleventy.config.js` configures the following:

- **Directories** — input `src/`, output `dist/`, includes `_includes/`, layouts `_includes/layouts/`.
- **Template engine** — `htmlTemplateEngine: 'njk'`, so `.html` files are processed with Nunjucks.
- **Dev server** (`setServerOptions`):
  - `port: 8080` — starting port.
  - `showAllHosts: true` — prints local network URLs for testing from other devices.
  - `watch: ['dist/css/**/*.css']` — triggers live reload when Tailwind rewrites the stylesheet.
- **Passthrough copy** — `src/images/`, `src/fonts/`, and `src/js/` are copied to `dist/images/`, `dist/fonts/`, and
  `dist/js/` (dotfiles are excluded, so `.gitkeep` placeholders are not emitted). The favicon files (`src/favicon.ico`,
  `src/favicon.svg`) are copied to the `dist/` root.
- **`rootPath` filter** — computes a relative prefix based on the current page depth. Use it for every asset link in
  templates:
  ```html
  <link rel="stylesheet" href="{{ page | rootPath }}css/style.css" />
  <img src="{{ page | rootPath }}images/photo.jpg" alt="Description" />
  ```
  On `/` the filter returns an empty string; on `/about/` it returns `../`, and so on.
- **Prettier transform** — for every generated `.html` file, Prettier formats the output using the project configuration
  (resolved once via `prettier.resolveConfig` and cached), with `parser: 'html'`. This keeps `dist/*.html` consistent
  with `.prettierrc` (including plugin rules) instead of using Prettier defaults.

### Tailwind CSS and theme

`src/css/style.css` is the single Tailwind entry point. In Tailwind v4 the configuration is CSS-first, so there is no
`tailwind.config.js`.

The starter stylesheet is intentionally minimal:

```css
@import 'tailwindcss';

/*
 * Tailwind CSS v4 uses CSS-first configuration.
 * Add your theme tokens, custom utilities, and base styles here, for example:
 *
 * @theme {
 *   --color-brand-500: oklch(0.72 0.15 240);
 *   --font-sans: 'Inter', system-ui, sans-serif;
 * }
 */
```

- Use `@theme` to define design tokens (colors, fonts, spacing, animations, etc.). Tokens become Tailwind utilities
  (`bg-brand-500`, `font-sans`, …).
- Use `@utility` for custom utilities and `@layer base` / `@layer components` for base styles and component classes.
- CSS is compiled with `@tailwindcss/cli` using `--minify` in both `dev:css` and `build:css`, producing a single-line
  minified `dist/css/style.css`.
- The demo templates use Tailwind's built-in utilities (`container mx-auto px-4`) without custom CSS.

### Prettier and Tailwind class sorting

The project formats source files and generated HTML with Prettier. Configuration in `.prettierrc`:

```json
{
  "printWidth": 120,
  "proseWrap": "always",
  "singleQuote": true,

  "plugins": ["prettier-plugin-classnames", "prettier-plugin-tailwindcss", "prettier-plugin-merge"],

  "tailwindStylesheet": "./src/css/style.css"
}
```

Important details:

- **Plugin order matters.** Prettier applies only the last plugin that supports a language, so `prettier-plugin-merge`
  **must be last**. It runs the preceding plugins sequentially (`classnames` → `tailwindcss`) and merges their results.
- **`prettier-plugin-tailwindcss`** sorts Tailwind classes in `class` attributes (and configured helper calls) according
  to the class order derived from `src/css/style.css` (Tailwind v4 CSS-first configuration).
- **`prettier-plugin-classnames`** wraps long `class` attributes based on `printWidth`.
- **`prettier-plugin-merge`** merges the transformations of the plugins listed before it.
- **`tailwindStylesheet`** must point to the CSS file containing `@import 'tailwindcss'` (or `@theme`).
- **`.prettierignore`** excludes `*.min.js`, `*.min.css`, `dist/`, and `pnpm-lock.yaml`. Prettier also respects
  `.gitignore` by default.
- Run `pnpm format` to format everything, or `pnpm format:check` to validate formatting without writing files.

Formatting on save (sorting classes) happens in the editor — see the next section.

### Editor integration (Zed)

`.zed/settings.json` configures Zed to use Prettier for HTML files and format on save:

```json
{
  "languages": {
    "HTML": {
      "formatter": "prettier",
      "format_on_save": "on"
    }
  }
}
```

Prettier must be allowed for the project (global Zed setting `"prettier": { "allowed": true }`). With this setup, saving
an `.html` file sorts Tailwind classes, wraps long class lists, and formats the markup according to `.prettierrc`.

For VS Code or other editors, install the Prettier extension, set it as the default formatter, enable format on save,
and ensure it uses the project's local Prettier and `.prettierrc`. The same plugins are picked up automatically.

## How To Guides

### Add a new page

Create a new `.html` file inside `src/` (outside `_includes/`) with front matter and the base layout:

```html
---
layout: base.html
title: About
---

<section class="container mx-auto px-4 py-8">
  <h1 class="text-3xl font-bold">About</h1>
</section>
```

Eleventy outputs it as `dist/about/index.html`, available at `/about/`. The `rootPath` filter automatically handles
relative paths at any depth.

### Add a partial

Create a file in `src/_includes/partials/`, for example `src/_includes/partials/hero.html`:

```html
<section class="bg-gray-100 py-16 text-center">
  <h2 class="text-4xl font-bold">Welcome</h2>
</section>
```

Include it from any page or layout:

```html
{% include "partials/hero.html" %}
```

Partials share the current template context, so they can access page data such as `{{ title }}` or `{{ page.url }}`.

### Use images and static assets

Put your image files into `src/images/`. They are copied to `dist/images/` automatically — no config changes needed.

Reference them in templates with the `rootPath` filter:

```html
<img src="{{ page | rootPath }}images/photo.jpg" alt="Description" width="800" height="600" loading="lazy" />
```

- Subdirectories are preserved: `src/images/logo/logo-dark.svg` → `dist/images/logo/logo-dark.svg`.
- Prefer SVG for logos and simple shapes; optimize PNG/JPEG/WebP before committing.
- Set `width` and `height` (or `aspect-ratio`) to avoid layout shift, and use `loading="lazy"` for images below the
  fold.

### Add custom JavaScript

Put your script files into `src/js/` (for example `src/js/main.js`). They are copied to `dist/js/` automatically — no
config changes needed.

Include the script in `src/_includes/layouts/base.html` or a page:

```html
<script src="{{ page | rootPath }}js/main.js" defer></script>
```

### Add or change fonts

The starter includes a self-hosted **Nunito** example in `src/fonts/Nunito/`, with `@font-face` rules and a
`--font-sans` theme token in `src/css/style.css`. Font files are copied to `dist/fonts/` automatically — no config
changes needed.

To add or replace a font:

1. Put the font files into `src/fonts/<Family>/` (for example `src/fonts/Inter/Inter-Regular.woff2`).
2. Add matching `@font-face` rules to `src/css/style.css` using relative URLs:

   ```css
   @font-face {
     font-family: 'Inter';
     src: url('../fonts/Inter/Inter-Regular.woff2') format('woff2');
     font-weight: 400;
     font-style: normal;
     font-display: swap;
   }
   ```

3. Apply the font family in `src/css/style.css` — via `@theme` (recommended) or `@layer base`:

   ```css
   @theme {
     --font-sans: 'Inter', system-ui, sans-serif;
   }
   ```

4. Rebuild CSS (`pnpm dev:css` or `pnpm build:css`).

Notes:

- Keep URLs relative (`../fonts/...`) so they resolve correctly from `dist/css/style.css` when opened via `file://`,
  served from the root, or hosted under a subpath.
- To replace Nunito, update the `@theme` `--font-sans` token, the `@layer base` `body` rule, and the `@font-face`
  declarations in `src/css/style.css`.
- Declare only the weights and styles you actually use, and make sure `font-weight` matches the actual font file (for
  example ExtraBold is `800`, Black is `900`).
- Include the required font license (for example `OFL.txt` for SIL Open Font License fonts) in the font directory.

### Customize the Tailwind theme

Tailwind v4 uses CSS-first configuration. Add a `@theme` block to `src/css/style.css`:

```css
@theme {
  --color-brand-500: oklch(0.72 0.15 240);
  --color-brand-700: oklch(0.55 0.15 240);
  --font-sans: 'Nunito', system-ui, sans-serif;
  --radius-brand: 0.75rem;
}
```

Use the generated utilities in templates (`bg-brand-500`, `text-brand-700`, `font-sans`, `rounded-brand`, etc.). Prefer
`@theme` over ad-hoc CSS for design tokens; use `@utility` for custom utilities and `@layer` for overrides.

### Change the dev server port or network exposure

Edit `setServerOptions` in `eleventy.config.js`:

```js
eleventyConfig.setServerOptions({
  port: 8080,
  showAllHosts: true,
  watch: ['dist/css/**/*.css'],
});
```

- Change `port` to use a different starting port. If the port is busy, Eleventy automatically tries the next one (up to
  10 attempts).
- `showAllHosts: true` prints every local network URL at startup. The dev server already listens on all network
  interfaces; this option controls the printed addresses.
- If another device cannot connect, see [Troubleshooting](#troubleshooting).

### Replace the test favicon

The boilerplate ships with a generic test favicon:

- `src/favicon.svg` — vector icon (rounded dark square with a light "E").
- `src/favicon.ico` — ICO fallback containing 16×16 and 32×32 images.

Both files are copied to `dist/` by passthrough copy and linked in `src/_includes/layouts/base.html`:

```html
<link rel="icon" href="{{ page | rootPath }}favicon.ico" sizes="any" />
<link rel="icon" href="{{ page | rootPath }}favicon.svg" type="image/svg+xml" />
```

To replace it, overwrite both files (keep the same names), or update the links and passthrough mapping if you rename
them. If browsers keep showing the old icon, hard-refresh or clear the favicon cache.

## Build Output and Deployment

Run `pnpm build` to produce a self-contained static site in `dist/` — this is the final clean HTML template for handoff
or integration:

```text
dist/
├── index.html
├── css/
│   └── style.css
├── fonts/          # Copied from src/fonts/ (Nunito included)
├── images/         # If src/images/ contains files
├── js/             # If src/js/ contains files
├── favicon.ico
└── favicon.svg
```

- `dist/` is cleaned before every build, so deleted templates and assets do not linger.
- `dist/css/style.css` is minified.
- `dist/index.html` (and any other generated HTML) is formatted by Prettier using the project config.
- All links and asset URLs are relative, so `dist/` can be opened directly from disk or hosted at any path.
- `dist/` is ready to be integrated into a backend project — see
  [Integrating with Laravel or Symfony](#integrating-with-laravel-or-symfony).

Deployment settings for common static hosts:

| Setting          | Value        |
| ---------------- | ------------ |
| Build command    | `pnpm build` |
| Output directory | `dist`       |

> Note: if you add a `site.webmanifest`, use relative icon paths so it keeps working when the site is opened from disk
> or deployed under a subpath.

## Integrating with Laravel or Symfony

The intended workflow for Laravel/Symfony projects is: build the complete static template in this boilerplate, then
integrate the clean output from `dist/` into the backend application.

1. **Copy assets into `public/`.** Preserve the same relative layout so the CSS font URLs (`../fonts/...`) keep working:

   ```text
   public/
   ├── css/style.css
   ├── fonts/...
   ├── images/...
   ├── favicon.ico
   └── favicon.svg
   ```

2. **Convert templates from Nunjucks to Blade or Twig.** Eleventy-specific syntax does not exist in the backend:

   | Eleventy / Nunjucks                           | Laravel Blade                           | Symfony Twig                                     |
   | --------------------------------------------- | --------------------------------------- | ------------------------------------------------ |
   | `layout: base.html` + `{{ content \| safe }}` | `@extends('layouts.base')` + `@section` | `{% extends 'layouts/base.html.twig' %}` + block |
   | `{% include "partials/header.html" %}`        | `@include('partials.header')`           | `{% include 'partials/header.html.twig' %}`      |
   | `{{ title }}`                                 | `{{ $title }}`                          | `{{ title }}`                                    |
   | `{{ page \| rootPath }}css/style.css`         | `{{ asset('css/style.css') }}`          | `{{ asset('css/style.css') }}`                   |
   | `{% if ... %}` / `{% for ... %}`              | `@if` / `@foreach`                      | `{% if %}` / `{% for %}`                         |

3. **Replace asset paths.** Change every `{{ page | rootPath }}...` occurrence to `asset('...')` (available in both
   Laravel Blade and Symfony Twig, and in Symfony Twig with the Asset component).
4. **Choose how to handle Tailwind CSS:**
   - Quick option: copy the built `dist/css/style.css` into `public/css/style.css` (no build step in the backend).
   - Recommended option: copy `src/css/style.css` (Tailwind v4 entry and `@theme`) into the backend and build it with
     Vite (Laravel) or AssetMapper/Encore (Symfony). If a bundler moves font files, update the `@font-face` URLs.
5. **Wire the favicon** with `asset('favicon.ico')` and `asset('favicon.svg')` in the backend layout.
6. **Make the backend the single source of truth.** After integration, edit Blade/Twig templates rather than keeping two
   copies in sync; keep this Eleventy project only as a design/prototype stage.

Minimal Laravel layout example:

```blade
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>@yield('title', 'My Site')</title>
    <link rel="icon" href="{{ asset('favicon.ico') }}" sizes="any" />
    <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml" />
    <link rel="stylesheet" href="{{ asset('css/style.css') }}" />
  </head>
  <body>
    @include('partials.header')

    <main>@yield('content')</main>

    @include('partials.footer')
  </body>
</html>
```

## Troubleshooting

### Port `8080` is already in use

Eleventy increments the port automatically (up to 10 attempts) and prints the actual URL, for example
`http://localhost:8081/`. To choose a different starting port, change `port` in `setServerOptions`.

### Another device on the same network cannot connect

1. Make sure both devices are on the same network (Wi-Fi/LAN) and not on a guest network with client isolation.
2. Use the network URL printed by Eleventy (with `showAllHosts: true`), not `localhost`.
3. Check the firewall on the host machine:
   - On Windows, allow Node.js on the active network profile, or allow inbound TCP port `8080`.
   - Inspect the active profile with `Get-NetConnectionProfile` and inbound rules for `node.exe` in Windows Defender
     Firewall.
4. Confirm the server is running (`pnpm dev`) and that the printed port matches the one you are requesting.

### `pnpm` fails with `Cannot find module .../corepack/dist/pnpm.js`

Node.js 25+ no longer bundles Corepack, but older Corepack shims may remain in the Node.js installation directory
(`C:\Program Files\nodejs\pnpm`, `pnpm.CMD`, `pnpm.ps1` on Windows). They shadow a working pnpm installation.

- Preferred fix (requires administrator rights): remove the stale shims from the Node.js directory.
- Alternative: install pnpm standalone from <https://pnpm.io/installation> or run `npm install -g pnpm`.
- Verify with `pnpm -v` and `where pnpm` (Windows) / `which pnpm` (Unix).

### Tailwind classes are not sorted on save

- Ensure the editor is using **Prettier** as the formatter for HTML and that the project's `node_modules/prettier` is
  used.
- Check `.prettierrc`: `prettier-plugin-tailwindcss` must be in `plugins`, `prettier-plugin-merge` must be last, and
  `tailwindStylesheet` must point to `./src/css/style.css`.
- Check that the CSS entry file contains `@import 'tailwindcss';` (or a Tailwind v4 `@theme` block).
- Verify from the command line: `pnpm exec prettier --check path/to/file.html` (or run
  `pnpm exec prettier path/to/file.html` to see the formatted output).
- Make sure the file is not matched by `.prettierignore` or `.gitignore`.

### Fonts do not load from `dist/`

- Verify that the font files exist under `src/fonts/` and are copied to `dist/fonts/` (passthrough copy is enabled by
  default).
- Ensure `@font-face` URLs are relative: `url('../fonts/Family/File.woff2')`. Absolute `/fonts/...` URLs fail when
  opening `dist/index.html` from disk or hosting under a subpath.
- Rebuild CSS after editing font declarations (`pnpm dev:css` or `pnpm build:css`).

### Favicon does not update

- Confirm `dist/favicon.ico` and `dist/favicon.svg` are generated by `pnpm build`.
- Check that `src/_includes/layouts/base.html` still contains the `<link rel="icon" ...>` tags.
- Clear the browser favicon cache or hard-refresh the page.

### CSS changes do not trigger live reload

- Run `pnpm dev` (not only `pnpm dev:11ty`) so the Tailwind watcher is running.
- `setServerOptions` includes `watch: ['dist/css/**/*.css']`; keep it if you change the output path.
- Restart the dev server after modifying `eleventy.config.js`.

### Build fails or Node version errors appear

- Check `node -v`. The project requires Node.js `>= 20.19` (declared in `package.json` and enforced by
  `prettier-plugin-tailwindcss` 0.8.x).
- Reinstall dependencies with `pnpm install` after pulling changes.

### `.html` files are not front matter / Nunjucks processed

- Files must live under `src/` and start with YAML front matter (`---`).
- `eleventy.config.js` sets `htmlTemplateEngine: 'njk'`; if you rename or move `eleventy.config.js`, restore it so
  `.html` templates continue using Nunjucks.

## License

Project code is licensed under the **ISC License** (see `package.json`). The bundled **Nunito** font is distributed
under the **SIL Open Font License 1.1** (see `src/fonts/Nunito/OFL.txt`). Any images, fonts, or other third-party assets
you add to a project built from this boilerplate remain subject to their respective licenses.
