"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Jost:wght@200;300;400;500&display=swap');
        .nav-link::after {
          content: '';
          display: block;
          width: 0;
          height: 1px;
          background: currentColor;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>

      {/* Announcement bar — hidden on very small screens */}
      <div className="fixed top-0 left-0 w-full z-50 bg-stone-900 text-center py-2">
        <p
          style={{ fontFamily: "'Jost', sans-serif" }}
          className="text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.35em] text-stone-300 uppercase font-light px-4 truncate"
        >
          Now accepting reservations for December · Call +1 234 567 890
        </p>
      </div>

      {/* Main navbar */}
      <nav
        className={`fixed top-8 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-white shadow-sm py-3" : "bg-white/95 py-4 md:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-3 items-center">

          {/* Left links — desktop only */}
          <ul className="hidden md:flex items-center gap-10">
            {[
              { label: "Menu", href: "#menu" },
              { label: "About Us", href: "#about" },
              { label: "Gallery", href: "#gallery" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="nav-link text-[11px] tracking-[0.2em] uppercase text-stone-700 hover:text-stone-900 cursor-pointer transition-colors duration-200"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400 }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger — mobile only, left side */}
          <button
            className="md:hidden flex flex-col gap-1.5 items-start justify-self-start"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block h-[1px] bg-stone-900 transition-all duration-300 ${menuOpen ? "w-6 rotate-45 translate-y-2.5" : "w-6"}`} />
            <span className={`block h-[1px] bg-stone-900 transition-all duration-300 ${menuOpen ? "opacity-0 w-4" : "w-4"}`} />
            <span className={`block h-[1px] bg-stone-900 transition-all duration-300 ${menuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-6"}`} />
          </button>

          {/* Center logo */}
          <div className="flex flex-col items-center gap-1 cursor-pointer">
            <p
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-[8px] md:text-[9px] tracking-[0.5em] text-stone-400 uppercase"
            >
              Restaurant
            </p>
            <h1
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-xl md:text-[28px] font-normal text-stone-900 leading-none tracking-wide"
            >
              Bella Roma
            </h1>
            <div className="hidden md:flex items-center gap-2">
              <span className="w-12 h-[0.5px] bg-stone-300" />
              <span
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="text-[8px] tracking-[0.4em] text-stone-400 uppercase"
              >
                Since 1998
              </span>
              <span className="w-12 h-[0.5px] bg-stone-300" />
            </div>
          </div>

          {/* Right links — desktop only */}
          <div className="hidden md:flex items-center justify-end gap-10">
            {[
              { label: "Events", href: "#testimonials" },
              { label: "Contact", href: "#reservation" },
            ].map((item) => (
              <li key={item.label} className="list-none">
                <a
                  href={item.href}
                  className="nav-link text-[11px] tracking-[0.2em] uppercase text-stone-700 hover:text-stone-900 cursor-pointer transition-colors duration-200"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400 }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <Link href="/reservations">
              <button
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="bg-stone-900 text-white text-[10px] tracking-[0.3em] uppercase px-6 py-3 hover:bg-stone-700 transition-colors duration-300 font-light"
              >
                Reserve
              </button>
            </Link>
          </div>

          {/* Reserve button — mobile only, right side */}
          <div className="md:hidden justify-self-end">
            <Link href="/reservations">
              <button
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="bg-stone-900 text-white text-[9px] tracking-[0.2em] uppercase px-4 py-2"
              >
                Reserve
              </button>
            </Link>
          </div>

        </div>

        {/* Mobile dropdown menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${menuOpen ? "max-h-96 border-t border-stone-100" : "max-h-0"}`}>
          <ul className="flex flex-col items-center gap-6 py-8 bg-white">
            {[
              { label: "Menu", href: "#menu" },
              { label: "About Us", href: "#about" },
              { label: "Gallery", href: "#gallery" },
              { label: "Events", href: "#testimonials" },
              { label: "Contact", href: "#reservation" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ fontFamily: "'Jost', sans-serif" }}
                  className="text-[11px] tracking-[0.3em] uppercase text-stone-700 cursor-pointer"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <Link href="/reservations" onClick={() => setMenuOpen(false)}>
              <button
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="bg-stone-900 text-white text-[10px] tracking-[0.3em] uppercase px-8 py-3 mt-2"
              >
                Reserve a Table
              </button>
            </Link>
          </ul>
        </div>

      </nav>
    </>
  )
}