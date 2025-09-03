import { Header } from "@/components/header"
import { HeroCarousel } from "@/components/hero-carousel"
import { HorizontalSection, GridSection } from "@/components/sections"
import { CartProvider } from "@/components/cart-provider"
import { mobiles, electronics, fashion } from "@/lib/mock-data"

export default function HomePage() {
  return (
    <CartProvider>
      <Header />
      <main className="bg-slate-50 pb-10">
        <HeroCarousel />
        <div className="mt-4 space-y-6">
          <HorizontalSection title="Best of Mobiles" products={mobiles} seeAllHref="/products?category=mobiles" />
          <HorizontalSection
            title="Top Deals on Electronics"
            products={electronics}
            seeAllHref="/products?category=electronics"
          />
          <GridSection title="Fashion Picks for You" products={fashion} />
        </div>
      </main>
      <footer className="mt-auto border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-slate-600">
          © {new Date().getFullYear()} ShopKart — A Flipkart-inspired UI demo.
        </div>
      </footer>
    </CartProvider>
  )
}
