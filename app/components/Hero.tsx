"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=80')`,
          transform: loaded ? "scale(1)" : "scale(1.05)",
          transition: "transform 1.8s ease-out",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">

        {/* Top label */}
        <div
          className="flex items-center gap-3 mb-6"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease 0.3s",
          }}
        >
          <span className="w-10 h-[1px] bg-white/60" />
          <p
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="text-[10px] tracking-[0.5em] text-white/80 uppercase"
          >
            Fine Dining Experience
          </p>
          <span className="w-10 h-[1px] bg-white/60" />
        </div>

        {/* Main heading */}
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "all 1s ease 0.5s",
          }}
          className="text-white text-6xl md:text-8xl font-normal leading-tight mb-4"
        >
          A Taste of
          <span className="block italic font-light">Authentic Italy</span>
        </h1>

        {/* Subheading */}
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease 0.8s",
          }}
          className="text-white/70 text-sm tracking-[0.2em] uppercase font-light mb-10 max-w-md"
        >
          Handcrafted pasta · Wood-fired flavors · Timeless recipes
        </p>

        {/* CTA Buttons */}
        <div
          className="flex items-center gap-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease 1s",
          }}
        >
          <Link href="/reservations">
            <button
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="bg-white text-stone-900 text-[11px] tracking-[0.3em] uppercase px-8 py-4 hover:bg-stone-100 transition-colors duration-300"
            >
              Reserve a Table
            </button>
          </Link>
          <button
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="border border-white/60 text-white text-[11px] tracking-[0.3em] uppercase px-8 py-4 hover:border-white transition-colors duration-300"
          >
            View Menu
          </button>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 1s ease 1.5s",
          }}
        >
          <span
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="text-white/50 text-[9px] tracking-[0.4em] uppercase"
          >
            Scroll
          </span>
          <div className="w-[1px] h-10 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full bg-white/60 animate-bounce"
              style={{ height: "40%" }} />
          </div>
        </div>

      </div>
    </section>
  )
}