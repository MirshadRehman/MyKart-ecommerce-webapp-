"use client"

// Lightweight cart state for demo UI
import type React from "react"
import { createContext, useContext, useMemo, useState } from "react"

export type Product = {
  id: string
  title: string
  image: string
  price: number
  originalPrice?: number
  rating?: number
  badge?: string
}

export type CartItem = Product & { quantity: number }

type CartContextValue = {
  items: CartItem[]
  addItem: (p: Product, qty?: number) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clear: () => void
  count: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = (p: Product, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.id === p.id)
      if (idx > -1) {
        const copy = [...prev]
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty }
        return copy
      }
      return [...prev, { ...p, quantity: qty }]
    })
  }

  const removeItem = (id: string) => setItems((prev) => prev.filter((it) => it.id !== id))

  const updateQty = (id: string, qty: number) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, quantity: qty } : it)).filter((it) => it.quantity > 0))

  const clear = () => setItems([])

  const count = useMemo(() => items.reduce((n, it) => n + it.quantity, 0), [items])
  const subtotal = useMemo(() => items.reduce((s, it) => s + it.price * it.quantity, 0), [items])

  const value: CartContextValue = { items, addItem, removeItem, updateQty, clear, count, subtotal }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
