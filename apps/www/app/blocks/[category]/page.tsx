import { BlocksBrowserPage } from "@/app/blocks/page"
import { categories } from "@/lib/blocks"
import { notFound } from "next/navigation"

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export function generateStaticParams() {
  return categories
    .filter((category) => category.id !== "all")
    .map((category) => ({ category: category.id }))
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params

  if (!categories.some((item) => item.id === category && item.id !== "all")) {
    notFound()
  }

  return <BlocksBrowserPage activeCategory={category} />
}
