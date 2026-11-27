#!/usr/bin/env node
import { cpSync, existsSync, readFileSync } from "node:fs"

const WWW = "../../www"

const { name, ordinalworks } = JSON.parse(readFileSync("package.json", "utf8"))
const entry = ordinalworks?.entry ?? name

for (const [from, to] of [
  ["dist", `${WWW}/public/p/${name}`],
  ["site", `${WWW}/src/projects/${entry}`],
]) {
  if (!existsSync(from)) continue
  cpSync(from, to, { recursive: true })
  console.log(`Copied ${from}/ to ${to}/`)
}
