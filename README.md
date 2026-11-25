# @ordinalworks/kit

Shared helpers for [Ordinal Works](https://ordinal.works) graphics.

```sh
pnpm add @ordinalworks/kit
```

## Tooltip

```ts
import { tooltip } from "@ordinalworks/kit/tooltip"
import "@ordinalworks/kit/tooltip.css"

tooltip({ area, graphic, keyOf, fill, onChange })
```

## Lint and format config

```ts
// oxlint.config.ts
export { default } from "@ordinalworks/kit/oxlint"
```

```ts
// oxfmt.config.ts
export { default } from "@ordinalworks/kit/oxfmt"
```

## Development

- `pnpm dev` runs the playground.
- `pnpm test`, `pnpm typecheck`, `pnpm lint`.
- `pnpm release minor` bumps the version and tags it. `git push --follow-tags` publishes it.
