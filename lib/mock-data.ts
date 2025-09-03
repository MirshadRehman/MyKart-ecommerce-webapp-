import type { Product } from "@/components/cart-provider"

// Using placeholder images per v0 guidelines with a hard-coded query
const img = (q: string) => `/placeholder.svg?height=240&width=240&query=${encodeURIComponent(q)}`

export const mobiles: Product[] = [
  {
    id: "phone-1",
    title: "AcePhone X1 5G (Black, 128 GB) (8 GB RAM)",
    image: img("Smartphone front"),
    price: 14999,
    originalPrice: 17999,
    rating: 4.3,
    badge: "Bank Offer",
  },
  {
    id: "phone-2",
    title: "NeoPhone M2 (Blue, 256 GB) (12 GB RAM)",
    image: img("Smartphone blue"),
    price: 22999,
    originalPrice: 25999,
    rating: 4.5,
    badge: "Top Seller",
  },
  {
    id: "phone-3",
    title: "LitePhone A3 (Green, 64 GB) (4 GB RAM)",
    image: img("Smartphone green"),
    price: 8999,
    rating: 4.1,
  },
  {
    id: "phone-4",
    title: "CamPhone Pro (Silver, 512 GB) (12 GB RAM)",
    image: img("Smartphone camera"),
    price: 49999,
    originalPrice: 54999,
    rating: 4.7,
  },
  {
    id: "phone-5",
    title: "MegaPhone Z (Purple, 128 GB) (8 GB RAM)",
    image: img("Smartphone angled"),
    price: 19999,
    rating: 4.2,
    badge: "Limited Stock",
  },
  {
    id: "phone-6",
    title: "MaxPhone 12 (Gold, 256 GB) (8 GB RAM)",
    image: img("Smartphone gold"),
    price: 34999,
    rating: 4.6,
  },
]

export const electronics: Product[] = [
  {
    id: "laptop-1",
    title: "UltraBook 14 (i5 12th Gen, 16GB, 512GB SSD)",
    image: img("Open laptop"),
    price: 58999,
    originalPrice: 69999,
    rating: 4.4,
    badge: "Exchange Offer",
  },
  {
    id: "headphone-1",
    title: "BassPro Wireless Headphones (ANC)",
    image: img("People listening headphones"),
    price: 3999,
    rating: 4.3,
  },
  {
    id: "tv-1",
    title: "Smart TV 55 inch 4K UHD",
    image: img("TV 55 inch"),
    price: 34999,
    rating: 4.2,
  },
  {
    id: "camera-1",
    title: "Mirrorless Cam X100",
    image: img("Camera mirrorless"),
    price: 64999,
    rating: 4.5,
  },
]

export const fashion: Product[] = [
  {
    id: "shoe-1",
    title: "RunFast Sneakers (Men)",
    image: img("Diverse sneaker collection"),
    price: 2499,
    rating: 4.1,
  },
  {
    id: "tee-1",
    title: "Classic Cotton T-Shirt",
    image: img("Plain white tshirt"),
    price: 499,
  },
  {
    id: "bag-1",
    title: "Urban Daypack",
    image: img("Colorful backpack on table"),
    price: 1299,
    rating: 4.0,
  },
  {
    id: "watch-1",
    title: "Smartwatch S3",
    image: img("Modern smartwatch"),
    price: 3499,
    rating: 4.2,
  },
]

export const allProducts: Product[] = [...mobiles, ...electronics, ...fashion]
