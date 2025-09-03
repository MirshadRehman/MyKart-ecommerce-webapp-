"use client"

import Link from "next/link"
import type { Product } from "./cart-provider"
import { ProductCard } from "./product-card"

export function HorizontalSection({
  title,
  products,
  seeAllHref,
}: {
  title: string
  products: Product[]
  seeAllHref?: string
}) {
  return (
    <section className="mx-auto max-w-7xl px-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-pretty text-lg font-semibold text-slate-900 md:text-xl">{title}</h2>
        {seeAllHref ? (
          <Link href={seeAllHref} className="text-sm text-blue-600 hover:underline">
            View All
          </Link>
        ) : null}
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {products.map((p) => (
          <div key={p.id} className="min-w-[180px] max-w-[180px]">
            <ProductCard product={p} compact />
          </div>
        ))}
      </div>
    </section>
  )
}

export function GridSection({ title, products }: { title: string; products: Product[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4">
      <h2 className="mb-3 text-pretty text-lg font-semibold text-slate-900 md:text-xl">{title}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
