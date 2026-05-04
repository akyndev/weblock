import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { blocks } from "../apps/www/lib/blocks"

const registry = {
  name: "weblock",
  homepage: "https://weblock.dev",
  items: blocks.map((block) => ({
    name: block.name,
    type: "registry:block",
    title: block.title,
    description: block.description,
    category: block.category,
    files: block.files.map((file) => ({
      path: file,
      type: "registry:component"
    })),
    registryDependencies: block.registryDependencies,
    dependencies: block.dependencies,
    meta: {
      inspiration: block.inspiration ?? "weblock"
    }
  }))
}

const outputPath = path.join(
  process.cwd(),
  "packages",
  "registry",
  "registry.json"
)

async function main() {
  await mkdir(path.dirname(outputPath), { recursive: true })
  await writeFile(outputPath, `${JSON.stringify(registry, null, 2)}\n`, "utf8")
}

main().catch((error: unknown) => {
  console.error(error)
  process.exit(1)
})
