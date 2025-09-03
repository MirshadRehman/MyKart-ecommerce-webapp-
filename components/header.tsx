"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "./cart-provider"
import { FaSearch, FaCartPlus  } from "react-icons/fa";

function SearchBar() {
  const [q, setQ] = useState("")
  const router = useRouter()
  return (
    <form
      className="relative flex w-full items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        if (!q.trim()) return
        router.push(`/products?q=${encodeURIComponent(q.trim())}`)
      }}
    >
      <Input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for products, brands and more"
        className=" w-full rounded-xl bg-white text-slate-900 placeholder:text-slate-500"
        aria-label="Search products"
      />
      <Button type="submit" className="absolute right-2 rounded-none bg-transparent text-gray-400">
        <FaSearch />
      </Button>
    </form>
  )
}

export function Header() {
  const pathname = usePathname()
  const { count, items, subtotal, removeItem, updateQty } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-blue-600 text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="font-semibold tracking-tight text-3xl">
          <span className="sr-only">Home</span>
          MyKart
        </Link>
        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>
        <div className="ml-auto flex items-center gap-3">
          <Button variant="secondary" className="rounded cursor-pointer bg-yellow-300 text-neutral-500 hover:bg-slate-100">
            Signin
          </Button>
          <Link href="/seller" className="hidden text-sm md:block">
            Become a Seller
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="secondary" className="rounded border border-gray-200 p-4 bg-transparent text-gray-100 cursor-pointer">
                <FaCartPlus className="w-5 h-5"/> {count > 0 ? `(${count})` : ""}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-md">
              <SheetHeader>
                <SheetTitle>Your Cart</SheetTitle>
              </SheetHeader>
              <div className="mt-4 flex h-[80vh] flex-col">
                <div className="flex-1 space-y-3 overflow-auto">
                  {items.length === 0 && <p className="text-sm text-slate-500">Your cart is empty.</p>}
                  {items.map((it) => (
                    <div key={it.id} className="flex items-center gap-3 rounded-md border p-3">
                      <img
                        src={it.image || "/placeholder.svg"}
                        alt={it.title}
                        className="h-16 w-16 rounded-md border object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-800">{it.title}</p>
                        <p className="text-sm font-semibold text-slate-900">₹{it.price.toLocaleString()}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => updateQty(it.id, it.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            -
                          </Button>
                          <span aria-live="polite" className="min-w-6 text-center">
                            {it.quantity}
                          </span>
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => updateQty(it.id, it.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </Button>
                        </div>
                      </div>
                      <Button variant="ghost" onClick={() => removeItem(it.id)} aria-label="Remove item">
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Subtotal</span>
                    <span className="text-lg font-semibold text-slate-900">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <Button className="mt-3 w-full rounded-none bg-amber-400 text-slate-900 hover:bg-amber-500">
                    Place Order
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="mx-auto block w-full px-4 pb-3 md:hidden">
        <SearchBar />
      </div>

      <nav className="w-full border-t border-blue-500 bg-blue-600/95">
        <div className="mx-auto hidden max-w-7xl items-center gap-6 overflow-x-auto px-4 py-2 text-sm md:flex">
          {["Mobiles", "Fashion", "Electronics", "Home", "Appliances", "Beauty", "Toys", "Two Wheelers"].map((c) => (
            <Link
              key={c}
              href={`/products?category=${encodeURIComponent(c.toLowerCase())}`}
              className={`whitespace-nowrap ${pathname?.startsWith("/products") ? "opacity-100" : "opacity-95"} hover:opacity-100`}
            >
              {c}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
