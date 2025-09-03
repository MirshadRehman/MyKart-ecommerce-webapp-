"use client"

import { useMemo } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { CartProvider, type Product } from "@/components/cart-provider"
import { allProducts } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"

function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart()
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="grid gap-6 md:grid-cols-12">
        <div className="rounded-md border bg-white p-4 md:col-span-5">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            className="mx-auto h-72 w-72 object-contain"
          />
          <div className="mt-3 flex gap-2">
            <Button
              className="flex-1 rounded-none bg-amber-400 text-slate-900 hover:bg-amber-500"
              onClick={() => addItem(product, 1)}
            >
              Add to Cart
            </Button>
            <Button className="flex-1 rounded-none bg-blue-600 hover:bg-blue-700">Buy Now</Button>
          </div>
        </div>
        <div className="md:col-span-7">
          <div className="rounded-md border bg-white p-4">
            <h1 className="text-pretty text-xl font-semibold text-slate-900">{product.title}</h1>
            <div className="mt-2 flex items-center gap-2">
              {product.rating ? (
                <span className="rounded-sm bg-green-600 px-2 py-0.5 text-sm font-semibold text-white">
                  {product.rating} ★
                </span>
              ) : null}
              <span className="text-sm text-slate-600">Ratings & Reviews</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="text-2xl font-semibold text-slate-900">₹{product.price.toLocaleString()}</span>
              {product.originalPrice ? (
                <span className="text-slate-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
              ) : null}
              {product.originalPrice ? (
                <span className="text-green-700">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
                </span>
              ) : null}
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p>• Free delivery available</p>
              <p>• Replacement within 7 days of delivery</p>
              <p>• Warranty: 1 Year Manufacturer Warranty</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>()
  const product = useMemo(() => allProducts.find((p) => p.id === params?.id), [params?.id])

  return (
    <CartProvider>
      <Header />
      <main className="bg-slate-50 pb-10">
        {!product ? (
          <div className="mx-auto max-w-7xl px-4 py-10">
            <p className="text-slate-700">Product not found.</p>
          </div>
        ) : (
          <ProductDetail product={product} />
        )}
      </main>
    </CartProvider>
  )
}
