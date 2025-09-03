"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Product } from "./cart-provider"
import { useCart } from "./cart-provider"
import { cn } from "@/lib/utils"

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { addItem } = useCart()
  return (
    <div className={cn("group rounded-md border bg-white p-3 transition-shadow hover:shadow", compact && "p-2")}>
      <Link href={`/products/${product.id}`} className="block">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          className={cn("mx-auto h-36 w-36 object-contain", compact && "h-28 w-28")}
        />
        <div className="mt-3">
          <p className={cn("line-clamp-2 text-sm text-slate-800", compact && "text-xs")}>{product.title}</p>
          <div className="mt-1 flex items-center gap-2">
            {product.rating ? (
              <span className="rounded-sm bg-green-600 px-1.5 py-0.5 text-xs font-semibold text-white">
                {product.rating} ★
              </span>
            ) : null}
            {product.badge ? <span className="text-xs text-amber-600">{product.badge}</span> : null}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className={cn("text-base font-semibold text-slate-900", compact && "text-sm")}>
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice ? (
              <span className={cn("text-sm text-slate-500 line-through", compact && "text-xs")}>
                ₹{product.originalPrice.toLocaleString()}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
      <Button
        onClick={() => addItem(product, 1)}
        variant="secondary"
        className="mt-3 w-full rounded-none bg-amber-400 text-slate-900 hover:bg-amber-500"
        aria-label={`Add ${product.title} to cart`}
      >
        Add to Cart
      </Button>
    </div>
  )
}
