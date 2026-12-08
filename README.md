# @ordinalworks/kit

Shared helpers for [Ordinal Works](https://ordinal.works) projects.

```sh
pnpm add @ordinalworks/kit
```

Names inside embeds use `vz-`, for classes, local custom properties, keyframes and the container. The site uses `ow-`, so its styles never reach into an embed. Shared tokens (`--ow-theme-*`, `--ow-font-*`, `--ow-text-*`, palette) and `data-ow-*` attributes keep `ow`.

### Tooltip

```ts
import { tooltip } from "@ordinalworks/kit/tooltip"
import "@ordinalworks/kit/tooltip.css"

tooltip({ area, graphic, keyOf, fill, onChange })
```

An `<hr>` in the tooltip draws a keyline across its full width.

### Embed

```ts
import { embed } from "@ordinalworks/kit/embed"

embed("who-profits", mount)
```

Calls `mount(root)` for each `[data-ow-embed="who-profits"]` container and shows a message if it fails. Also exports:

- `html`, a template tag (`String.raw`) so HTML strings get highlighting and formatting
- `loadData<T>(root)`, which fetches `data.json` from the folder www sets in `data-base`, or `/` on the dev server
- `rovingFocus(list, shown)`, for charts with many focusable rows. The chart is one Tab stop; arrow keys, Home and End move through the rows in the order shown. Rows never move in the page, which would replay their animations. Call `refresh()` after a re-sort, which puts the Tab stop back on the top row
- `reducedMotion()`

```ts
import "@ordinalworks/kit/embed.css"
```

Base embed styles: a `vz-embed` container, grid layout, site font and colours, a fade in on `data-ready`, `vz-fade` and `vz-rise` keyframes, `.vz-nowrap` and `.vz-label`.

### Controls

```ts
import { options, slider, uid } from "@ordinalworks/kit/controls"
import "@ordinalworks/kit/controls.css"

const update = slider(input) // keeps the filled track in step; call update() after setting the value in code
const id = uid("sort") // vz-sort-1, unique on the page
options({ from: "Bug introduced", to: "Made public" }) // <option> tags
```

Labels are explicit, with `for` and `id`, since voice control does not pick up wrapped labels. `uid()` keeps ids unique when an embed mounts twice:

```html
<div class="vz-select">
  <label class="vz-label" for="${id}">Sort by</label>
  <span class="vz-select-box"
    ><select id="${id}" name="sort">
      …
    </select></span
  >
</div>
```

Markup for each control is in the playground.

### Tokens

```css
@import "@ordinalworks/kit/palette.css";
@import "@ordinalworks/kit/tokens.css";
```

The colour palette and site tokens (colours, type sizes, weights, easing, layout), shared by the site and every project. Fonts come from the site.

### Format

```ts
import { millions, ordinal, pct, pounds } from "@ordinalworks/kit/format"

pounds(225000) // £225,000
millions(118420) // £118.4bn, from £m
pct(0.1234) // 12.3%, for CSS
ordinal(22) // 22nd
```

### Bars

```ts
import { bars } from "@ordinalworks/kit/bars"

writeFileSync("out/profits.json", JSON.stringify(bars(title, list, { key }), null, 2))
```

Bar chart data for the Bars component in www, from pipeline scripts. Values are £m unless `format` is given.

### Project config

```ts
// vite.config.ts
export { default } from "@ordinalworks/kit/vite"
```

```ts
// oxlint.config.ts
export { default } from "@ordinalworks/kit/oxlint"
```

```ts
// oxfmt.config.ts
export { default } from "@ordinalworks/kit/oxfmt"
```

### Data

```ts
import {
  fetchOk,
  readCsv,
  renderThumbnails,
  toCsv,
  writeJson,
  writeSources,
} from "@ordinalworks/kit/data"
```

For pipeline scripts, in Node only. Files are `URL`s, such as `new URL("../www/sources.yaml", import.meta.url)`, and folders are made as needed.

- `readCsv` and `parseCsv`: CSV with quoted fields
- `toCsv`: unquoted CSV
- `writeJson`: indented, or `{ compact: true }` for embed data
- `writeSources`: `sources.yaml` for a www entry
- `fetchOk`: throws on an error status
- `renderThumbnails`: writes SVGs and renders WebP (lossless, transparent) and PNG (on white) with ImageMagick

## Flags

```ts
import { alpha2, flagUrl } from "@ordinalworks/kit/flags"

flagUrl("gb") // https://ordinal.works/assets/flags/64/gb.webp
flagUrl("gb", 32) // 32px wide
flagUrl(alpha2("GBR")!) // from a three-letter ISO code
```

Flags come from the assets repo, served from `ordinal.works/assets/flags/`.

## Site copy

```json
"scripts": { "site": "pnpm app && copy-to-www" },
"ordinalworks": { "entry": "where-your-energy-bill-goes" }
```

`copy-to-www` copies `dist/` to `www/public/p/<package name>/` and `www/` to `www/src/projects/<entry>/`. Pipeline scripts write thumbnails, chart data and sources into the project `www/` folder, laid out like the www entry, and the project commits them. The entry defaults to the package name.

### Development

- `pnpm dev` runs the playground.
- `pnpm test`, `pnpm typecheck`, `pnpm lint`.
- `pnpm release minor` bumps the version and tags it. `git push --follow-tags` publishes it.
