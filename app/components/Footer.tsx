"use client"

import { useEffect, useRef, useState } from "react"

// ============================================================
// 🎓 TUTORIAL — Data at the top
// Same principle as every other section
// All the footer links and social links live here
// Easy to update for any client — just change the data
// ============================================================
const footerLinks = {
  Explore: ["Menu", "About Us", "Gallery", "Events", "Contact"],
  Experience: ["Private Dining", "Wine Cellar", "Chef's Table", "Gift Cards"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
}

const socialLinks = [
  { label: "Instagram", url: "#" },
  { label: "Facebook", url: "#" },
  { label: "TripAdvisor", url: "#" },
]

export default function Footer() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Same scroll observer pattern as every section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <footer ref={ref} className="bg-stone-950 px-6 pt-20 pb-8">
      <div className="max-w-6xl mx-auto">

        {/* Top section — logo + links grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-5 gap-12 pb-16 border-b border-stone-800"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease 0.1s",
          }}
        >

          {/* Brand column — takes up 2 cols on desktop */}
          <div className="col-span-2">
            {/* Logo */}
            <div className="mb-6">
              <p
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="text-[9px] tracking-[0.5em] text-stone-500 uppercase mb-1"
              >
                Restaurant
              </p>
              <h2
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-3xl font-normal text-white italic"
              >
                Bella Roma
              </h2>
            </div>

            <p
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-stone-500 font-light text-sm leading-relaxed mb-8 max-w-xs"
            >
              Authentic Italian cuisine crafted with passion, tradition, and
              the finest ingredients since 1998.
            </p>

            {/* Social links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  style={{ fontFamily: "'Jost', sans-serif" }}
                  className="text-[10px] tracking-[0.2em] uppercase text-stone-500 hover:text-white transition-colors duration-300 border border-stone-800 hover:border-stone-600 px-3 py-2"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* ============================================================
              🎓 TUTORIAL — Object.entries()
              Object.entries(footerLinks) returns an array of [key, value] pairs
              Example:
              [
                ["Explore", ["Menu", "About Us", ...]],
                ["Experience", ["Private Dining", ...]],
                ["Legal", ["Privacy Policy", ...]]
              ]
              We destructure each pair as [category, links]
              category = "Explore", links = ["Menu", "About Us", ...]
              This is similar to Object.keys() but gives us BOTH
              the key AND the value at the same time
              ============================================================ */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="text-[10px] tracking-[0.35em] uppercase text-stone-400 mb-5"
              >
                {category}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{ fontFamily: "'Jost', sans-serif" }}
                      className="text-sm text-stone-500 font-light hover:text-white transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter strip */}
        <div
          className="py-12 border-b border-stone-800 grid md:grid-cols-2 gap-8 items-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "all 0.8s ease 0.3s",
          }}
        >
          <div>
            <h3
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-2xl font-normal text-white mb-2"
            >
              Stay in the loop
            </h3>
            <p
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-stone-500 font-light text-sm"
            >
              Special menus, seasonal events, exclusive offers.
            </p>
          </div>

          {/* ============================================================
              🎓 TUTORIAL — Inline mini form
              This is the same controlled input pattern from Reservation
              But simplified — just one email field
              No need for a full FormData interface for a single input
              A simple useState string is enough
              ============================================================ */}
          <NewsletterForm />
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{
            opacity: visible ? 1 : 0,
            transition: "all 0.8s ease 0.5s",
          }}
        >
          <p
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="text-stone-600 text-[11px] tracking-[0.2em]"
          >
            © {new Date().getFullYear()} Bella Roma. All rights reserved.
          </p>

          {/* ============================================================
              🎓 TUTORIAL — new Date().getFullYear()
              This automatically outputs the current year
              So the copyright year is ALWAYS up to date
              No need to manually update it every January
              Small detail but clients notice it
              ============================================================ */}
          <p
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="text-stone-700 text-[11px] tracking-[0.2em]"
          >
            Designed & Built with passion
          </p>
        </div>

      </div>
    </footer>
  )
}

// ============================================================
// 🎓 TUTORIAL — Splitting into smaller components
// The newsletter form is its own mini component inside this file
// Why? Because it has its own state (email, submitted)
// that has nothing to do with the rest of the Footer
// Keeping it separate makes the code cleaner and easier to read
// You can have multiple components in one file —
// just make sure only ONE has export default (the main one)
// ============================================================
function NewsletterForm() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
  }

  return subscribed ? (
    <p
      style={{ fontFamily: "'Jost', sans-serif" }}
      className="text-[11px] tracking-[0.3em] uppercase text-stone-400"
    >
      ✓ Thank you for subscribing
    </p>
  ) : (
    <form
      onSubmit={handleSubscribe}
      className="flex gap-0"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        style={{ fontFamily: "'Jost', sans-serif" }}
        className="flex-1 bg-stone-900 border border-stone-800 px-4 py-3 text-sm text-white placeholder:text-stone-600 focus:outline-none focus:border-stone-600 transition-colors"
      />
      <button
        type="submit"
        style={{ fontFamily: "'Jost', sans-serif" }}
        className="bg-white text-stone-900 text-[10px] tracking-[0.3em] uppercase px-6 py-3 hover:bg-stone-200 transition-colors duration-300 whitespace-nowrap"
      >
        Subscribe
      </button>
    </form>
  )
}