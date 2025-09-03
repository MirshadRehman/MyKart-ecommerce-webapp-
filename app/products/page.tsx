// Product Listing page with simple filters and grid
"use client"

import { useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { CartProvider } from "@/components/cart-provider"
import { allProducts, mobiles, electronics, fashion } from "@/lib/mock-data"
import { ProductCard } from "@/components/product-card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function ProductsPage() {
  const params = useSearchParams()
  const q = params.get("q")?.toLowerCase() || ""
  const category = params.get("category")?.toLowerCase() || ""

  const products = useMemo(() => {
    let data = allProducts
    if (category) {
      if (category.includes("mobile")) data = mobiles
      else if (category.includes("electronic")) data = electronics
      else if (category.includes("fashion")) data = fashion
    }
    if (q) {
      data = data.filter((p) => p.title.toLowerCase().includes(q))
    }
    return data
  }, [q, category])

  return (
    <CartProvider>
      <Header />
      <main className="mx-auto max-w-7xl gap-6 px-4 py-6 md:grid md:grid-cols-12">
        <aside className="hidden rounded-md border bg-white p-4 md:col-span-3 md:block">
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Filters</h2>
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium text-slate-800">Category</p>
              <div className="space-y-2 text-sm">
                <Link href="/products?category=mobiles" className="block hover:underline">
                  Mobiles
                </Link>
                <Link href="/products?category=electronics" className="block hover:underline">
                  Electronics
                </Link>
                <Link href="/products?category=fashion" className="block hover:underline">
                  Fashion
                </Link>
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-slate-800">Availability</p>
              <div className="flex items-center gap-2">
                <Checkbox id="in-stock" defaultChecked />
                <Label htmlFor="in-stock">In Stock</Label>
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-slate-800">Offers</p>
              <div className="flex items-center gap-2">
                <Checkbox id="bank-offer" />
                <Label htmlFor="bank-offer">Bank Offer</Label>
              </div>
            </div>
          </div>
        </aside>
        <section className="md:col-span-9">
          <div className="mb-3 text-sm text-slate-600">
            Showing <span className="font-medium text-slate-900">{products.length}</span> results
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </main>
    </CartProvider>
  )
}
