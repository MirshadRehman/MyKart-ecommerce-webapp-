"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const slides = [
  {
    id: "s1",
    src: "/big-electronics-sale-banner.png",
    alt: "Big Electronics Sale Banner",
  },
  {
    id: "s2",
    src: "/fashion-festival-banner.png",
    alt: "Fashion Festival Banner",
  },
  {
    id: "s3",
    src: "/home-appliances-deals-banner.png",
    alt: "Home Appliances Deals Banner",
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 3500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="mx-auto max-w-7xl px-4 pt-4">
      <div className="relative overflow-hidden rounded-md">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${index * 100}%)` }}
          aria-live="polite"
        >
          {slides.map((s) => (
            <img
              key={s.id}
              src={s.src || "/placeholder.svg"}
              alt={s.alt}
              className="h-[180px] w-full object-cover md:h-[320px]"
            />
          ))}
        </div>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              className={cn("h-2 w-2 rounded-full border border-white", i === index ? "bg-white" : "bg-transparent")}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
