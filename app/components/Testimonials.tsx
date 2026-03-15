"use client"

import { useEffect, useRef, useState } from "react"

// ============================================================
// 🎓 TUTORIAL — Data at the top
// Same principle as Menu and Gallery
// For a real client you'd pull these from Google Reviews or Tripadvisor
// For now we hardcode them — easy to swap out later
// ============================================================
const testimonials = [
  {
    name: "Sofia Marchetti",
    location: "Milan, Italy",
    review:
      "Bella Roma transported me straight back to my grandmother's kitchen in Naples. The tagliatelle al ragù was the best I've had outside of Italy. An unforgettable evening.",
    rating: 5,
  },
  {
    name: "James Whitfield",
    location: "London, UK",
    review:
      "We came for our anniversary and were blown away. The attention to detail — from the food to the service to the atmosphere — was absolutely world class. We will be back.",
    rating: 5,
  },
  {
    name: "Léa Fontaine",
    location: "Paris, France",
    review:
      "As a French person I don't say this lightly — this is the finest Italian restaurant I have ever visited. The osso buco was perfection. The tiramisu made me emotional.",
    rating: 5,
  },
  {
    name: "Marcus Becker",
    location: "Berlin, Germany",
    review:
      "Booked a table for a business dinner and it was the perfect choice. Elegant without being stuffy, and the food genuinely impressed even our most demanding guests.",
    rating: 5,
  },
]

export default function Testimonials() {
  const [visible, setVisible] = useState(false)

  // ============================================================
  // 🎓 TUTORIAL — Active index state
  // This tracks WHICH testimonial is currently showing
  // Starts at 0 (first testimonial)
  // When it reaches the last one it wraps back to 0
  // ============================================================
  const [activeIndex, setActiveIndex] = useState(0)

  // ============================================================
  // 🎓 TUTORIAL — isAnimating state
  // When we switch testimonials we briefly set this to true
  // This triggers a fade-out → swap content → fade-in effect
  // Without this the content would just instantly swap — looks cheap
  // ============================================================
  const [isAnimating, setIsAnimating] = useState(false)

  const ref = useRef<HTMLDivElement>(null)

  // Same scroll observer pattern as every section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // ============================================================
  // 🎓 TUTORIAL — setInterval (auto-rotating carousel)
  // setInterval is a built-in JavaScript function that runs code
  // repeatedly on a timer — like a clock that ticks every X milliseconds
  // 5000 milliseconds = 5 seconds
  //
  // The flow:
  // Every 5 seconds → trigger animation → wait 400ms for fade out
  // → swap to next testimonial → fade back in
  //
  // Why the dependency array has [activeIndex]:
  // We need the latest activeIndex value to calculate the next one
  // So we re-create the interval every time activeIndex changes
  //
  // The cleanup (return) is critical here —
  // without it you'd stack up multiple intervals on top of each other
  // causing the carousel to speed up over time — a classic bug
  // ============================================================
  useEffect(() => {
    const interval = setInterval(() => {
      // Step 1 — trigger fade out
      setIsAnimating(true)

      // Step 2 — after 400ms (fade out done) swap the content
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length)
        // Step 3 — fade back in
        setIsAnimating(false)
      }, 400)
    }, 5000)

    // Cleanup — clear the interval when component unmounts or activeIndex changes
    return () => clearInterval(interval)
  }, [activeIndex])

  // ============================================================
  // 🎓 TUTORIAL — Manual navigation function
  // When the user clicks a dot or arrow we:
  // 1. Clear the auto-rotate (by changing activeIndex, the useEffect above re-runs)
  // 2. Trigger the same fade animation as the auto-rotate
  // 3. Swap to the chosen index
  // This way manual and auto navigation look identical
  // ============================================================
  const goTo = (index: number) => {
    if (index === activeIndex) return // do nothing if already on this one
    setIsAnimating(true)
    setTimeout(() => {
      setActiveIndex(index)
      setIsAnimating(false)
    }, 400)
  }

  const current = testimonials[activeIndex]

  return (
    <section id="testimonials" ref={ref} className="bg-stone-900 py-16 md:py-24 lg:py-32 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Section header */}
        <div
          className="text-center mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease 0.1s",
          }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-stone-600" />
            <p
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-[10px] tracking-[0.4em] text-stone-500 uppercase"
            >
              What People Say
            </p>
            <span className="w-8 h-[1px] bg-stone-600" />
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-5xl font-normal text-white"
          >
            Guest Reviews
          </h2>
        </div>

        {/* ============================================================
            🎓 TUTORIAL — The testimonial card
            isAnimating controls opacity — creates the fade in/out effect
            transition-opacity duration-400 makes it smooth
            The content inside changes while opacity is 0 (invisible)
            so the user never sees the instant swap — only the smooth fade
            ============================================================ */}
        <div
          className="text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "all 0.8s ease 0.3s",
          }}
        >
          <div
            className={`transition-opacity duration-400 ${
              isAnimating ? "opacity-0" : "opacity-100"
            }`}
          >

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-8">
              {/* ============================================================
                  🎓 TUTORIAL — Rendering a fixed number of elements
                  Array.from({ length: 5 }) creates an array of 5 empty slots
                  We .map() over it just to render 5 star icons
                  current.rating controls how many are gold vs grey
                  i < current.rating → gold star
                  i >= current.rating → grey star
                  ============================================================ */}
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-xl ${
                    i < current.rating ? "text-amber-400" : "text-stone-600"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>

            {/* Large quote mark — purely decorative */}
            <p
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-stone-600 text-8xl leading-none mb-4 select-none"
            >
              "
            </p>

            {/* Review text */}
            <p
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-white/90 text-xl md:text-2xl font-light italic leading-relaxed mb-10 max-w-3xl mx-auto"
            >
              {current.review}
            </p>

            {/* Divider */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-12 h-[1px] bg-stone-600" />
              <span className="w-1.5 h-1.5 rounded-full bg-stone-600" />
              <span className="w-12 h-[1px] bg-stone-600" />
            </div>

            {/* Reviewer name and location */}
            <p
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-white text-lg font-normal mb-1"
            >
              {current.name}
            </p>
            <p
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-stone-500 text-[11px] tracking-[0.3em] uppercase"
            >
              {current.location}
            </p>
          </div>

          {/* ============================================================
              🎓 TUTORIAL — Navigation dots
              One dot per testimonial — generated with .map()
              Clicking a dot calls goTo(index) to jump to that testimonial
              The active dot is white and wider — inactive dots are grey
              This gives the user a visual indicator of where they are
              ============================================================ */}
          <div className="flex justify-center gap-3 mt-14">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`h-[2px] transition-all duration-500 ${
                  activeIndex === index
                    ? "w-8 bg-white"
                    : "w-4 bg-stone-600 hover:bg-stone-400"
                }`}
              />
            ))}
          </div>

          {/* Previous and Next arrows */}
          <div className="flex justify-center gap-6 mt-10">
            <button
              onClick={() =>
                goTo((activeIndex - 1 + testimonials.length) % testimonials.length)
              }
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-stone-500 hover:text-white text-[11px] tracking-[0.3em] uppercase transition-colors duration-300"
            >
              ← Prev
            </button>
            <button
              onClick={() => goTo((activeIndex + 1) % testimonials.length)}
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-stone-500 hover:text-white text-[11px] tracking-[0.3em] uppercase transition-colors duration-300"
            >
              Next →
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}