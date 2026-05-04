import { BlockPreview } from "@/components/site/block-preview"
import { highlightCode } from "@/components/site/code-block"
import { getBlock } from "@/lib/blocks"
import { readBlockSource } from "@/lib/block-source"

interface DocsBlockPreviewProps {
  name: string
}

export async function DocsBlockPreview({ name }: DocsBlockPreviewProps) {
  const block = getBlock(name)

  if (!block) {
    return null
  }

  const source = await readBlockSource(block.files[0])
  const highlightedCode = await highlightCode(source)

  return (
    <BlockPreview
      name={block.name}
      title={block.title}
      description={block.description}
      code={source}
      highlightedCode={highlightedCode}
      files={block.files}
      variants={block.variants}
    />
  )
}
