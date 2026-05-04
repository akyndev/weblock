import { readFile } from "node:fs/promises"
import path from "node:path"

export async function readBlockSource(file: string) {
  const relativeFile = file.startsWith("components/")
    ? file.slice("components/".length)
    : file

  return readFile(path.join(process.cwd(), "components", relativeFile), "utf8")
}
