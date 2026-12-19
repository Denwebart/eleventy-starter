# Eleventy + Tailwind CSS v4 Starter

[![Eleventy](https://img.shields.io/badge/Eleventy-3.x-1a1a1a?logo=eleventy)](https://www.11ty.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.19-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-10-ffca28?logo=pnpm&logoColor=black)](https://pnpm.io/)

A clean, minimal starter for building static websites with **Eleventy 3**, **Tailwind CSS v4**, and **Nunjucks**.
Templates live in plain `.html` files with front matter, Tailwind is compiled in parallel with Eleventy during
development, and production builds emit minified CSS ready for any static host.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
  - [Eleventy configuration](#eleventy-configuration)
  - [Tailwind CSS and theme](#tailwind-css-and-theme)
  - [Prettier and Tailwind class sorting](#prettier-and-tailwind-class-sorting)
  - [Editor integration (Zed)](#editor-integration-zed)
- [How To Guides](#how-to-guides)
  - [Add a new page](#add-a-new-page)
  - [Add a partial](#add-a-partial)
  - [Use images and static assets](#use-images-and-static-assets)
  - [Use JavaScript](#use-javascript)
  - [Add or change fonts](#add-or-change-fonts)
  - [Customize the Tailwind theme](#customize-the-tailwind-theme)
  - [Change the dev server port or network exposure](#change-the-dev-server-port-or-network-exposure)
- [Build Output and Deployment](#build-output-and-deployment)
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
- **Self-hosted Nunito font** — `woff2` files with `@font-face` declarations in `src/css/style.css` and relative
  `../fonts/...` URLs.
- **Tailwind class sorting on save** — Prettier with `prettier-plugin-tailwindcss`, `prettier-plugin-classnames`, and
  `prettier-plugin-merge`.
- **Consistent generated HTML** — an Eleventy transform formats output HTML with the project Prettier configuration.
- **Passthrough assets** — `src/images/` and `src/fonts/` are copied into `dist/`.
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
    │       ├── header.html    # Header partial
    │       └── footer.html    # Footer partial
    ├── css/
    │   └── style.css          # Tailwind CSS entry point, theme and fonts
    ├── fonts/
    │   └── Nunito/            # Self-hosted Nunito woff2 files
    ├── images/
    │   ├── favicon/           # Favicons and site.webmanifest
    │   └── ...                # Other static images
    ├── favicon.svg            # Source SVG favicon
    └── index.html             # Home page
```

Generated output is written to `dist/` (ignored by Git):

```text
dist/
├── index.html
├── css/
│   └── style.css              # Minified Tailwind CSS
├── fonts/
│   └── Nunito/                # Copied from src/fonts/ via passthrough
└── images/                    # Copied from src/images/ via passthrough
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
- **Passthrough copy** — `src/images` and `src/fonts` are copied as-is to `dist/images` and `dist/fonts`.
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

Current contents include:

- `@import 'tailwindcss';` — loads Tailwind v4.
- `@utility container { ... }` — custom container utility (centered, horizontal padding).
- `@layer base` — sets `body` font to `Nunito, system-ui, sans-serif`.
- `@layer utilities` — helper classes and keyframe animations (`movebounce`, `moveleftbounce`, `rotate`, `fadeInDown`)
  plus `[x-cloak]` and `.expand-hover-area`.
- `@font-face` declarations for Nunito with relative URLs:

  ```css
  @font-face {
    font-family: 'Nunito';
    src: url('../fonts/Nunito/Nunito-Regular.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  ```

  The compiled stylesheet lives at `dist/css/style.css`, so `../fonts/...` resolves to `dist/fonts/...`. Relative URLs
  are intentional: they work when `dist/index.html` is opened directly from disk, when served from the domain root, and
  when deployed under a subpath. Do not change them to `/fonts/...`.

- CSS is compiled with `@tailwindcss/cli` using `--minify` in both `dev:css` and `build:css`, producing a single-line
  minified `dist/css/style.css`.

To customize the theme, add tokens to a `@theme` block in `src/css/style.css`:

```css
@theme {
  --color-brand-500: oklch(0.72 0.15 240);
  --font-sans: 'Nunito', system-ui, sans-serif;
}
```

Tokens become Tailwind utilities (`bg-brand-500`, `font-sans`, etc.).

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

<div class="container">
  <h1 class="text-3xl font-bold">About</h1>
</div>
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

1. Place files inside `src/images/` (or `src/fonts/` for fonts). Everything is copied to `dist/images/` (or
   `dist/fonts/`) by passthrough copy.
2. Reference images in templates with the `rootPath` filter:

```html
<img src="{{ page | rootPath }}images/photo.jpg" alt="Description" />
```

Subdirectories inside `src/images/` are preserved; for example `src/images/logo/logo-dark.svg` becomes
`dist/images/logo/logo-dark.svg`.

### Use JavaScript

JavaScript passthrough is not enabled by default because the starter contains no JS assets. To add client-side scripts:

1. Create `src/js/main.js`.
2. Add passthrough copy in `eleventy.config.js`:

   ```js
   eleventyConfig.addPassthroughCopy('src/js');
   ```

3. Include the script in `src/_includes/layouts/base.html` or a page:

   ```html
   <script src="{{ page | rootPath }}js/main.js" defer></script>
   ```

4. Restart `pnpm dev` so Eleventy picks up the configuration change.

### Add or change fonts

1. Add `.woff2` files to `src/fonts/<Family>/`.
2. Add matching `@font-face` rules to `src/css/style.css` using relative URLs:

   ```css
   @font-face {
     font-family: 'Nunito';
     src: url('../fonts/Nunito/Nunito-Regular.woff2') format('woff2');
     font-weight: 400;
     font-style: normal;
     font-display: swap;
   }
   ```

3. Ensure the family is applied (`body { font-family: ... }` in `@layer base`, or a `--font-sans` theme token).
4. Rebuild CSS (`pnpm dev:css` or `pnpm build:css`). The font folder is copied by the `src/fonts` passthrough, so no
   extra Eleventy configuration is needed.

Note: font weights in `@font-face` must match the actual files (for example `Nunito-ExtraBold.woff2` is weight `800`,
while `Nunito-Black.woff2` is `900`). Keep URLs relative (`../fonts/...`) so they resolve correctly from
`dist/css/style.css`.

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

## Build Output and Deployment

Run `pnpm build` to produce a self-contained static site in `dist/`:

```text
dist/
├── index.html
├── css/
│   └── style.css
├── fonts/
│   └── Nunito/
└── images/
```

- `dist/` is cleaned before every build, so deleted templates and assets do not linger.
- `dist/css/style.css` is minified.
- `dist/index.html` (and any other generated HTML) is formatted by Prettier using the project config.
- All links and asset URLs are relative, so `dist/` can be opened directly from disk or hosted at any path.

Deployment settings for common static hosts:

| Setting          | Value        |
| ---------------- | ------------ |
| Build command    | `pnpm build` |
| Output directory | `dist`       |

> Note: `src/images/favicon/site.webmanifest` currently references icons with root-absolute paths
> (`/images/favicon/...`). If you deploy to a subpath (for example a GitHub Pages project site), update those paths to
> match your base URL.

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

- Verify that `src/fonts/Nunito/*.woff2` exists and that the build copies them to `dist/fonts/Nunito/`.
- Ensure `@font-face` URLs are relative: `url('../fonts/Nunito/...')`. Absolute `/fonts/...` URLs fail when opening
  `dist/index.html` from disk or hosting under a subpath.
- Rebuild CSS after editing font declarations (`pnpm dev:css` or `pnpm build:css`).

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

- Project code is licensed under the **ISC License** (see `package.json`).
- The self-hosted **Nunito** font family is distributed under the **SIL Open Font License 1.1**.
- Image and brand assets belong to their respective owners.
