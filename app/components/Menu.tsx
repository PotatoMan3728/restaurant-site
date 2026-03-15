"use client"

import { useEffect, useRef, useState } from "react"

// ============================================================
// 🎓 TUTORIAL — Data Structure
// Instead of hardcoding menu items directly in the HTML,
// we store all our data in a JavaScript object UP TOP.
// This is called "separating your data from your UI"
// Benefits:
// 1. Easy to update — client wants to change a price? One line edit
// 2. Clean code — your JSX doesn't get cluttered with raw data
// 3. Reusable — you can later fetch this from a database instead
// ============================================================
const menuData = {
  Starters: [
    {
      name: "Burrata Pugliese",
      description: "Fresh burrata, heirloom tomatoes, basil oil, sea salt",
      price: "€14",
      tag: "Chef's Pick",
    },
    {
      name: "Carpaccio di Manzo",
      description: "Thinly sliced beef, rocket, shaved parmesan, truffle oil",
      price: "€16",
      tag: null, // null means no badge will show for this item
    },
    {
      name: "Frittura di Calamari",
      description: "Crispy fried squid, lemon aioli, fresh chilli",
      price: "€13",
      tag: null,
    },
    {
      name: "Zuppa di Pomodoro",
      description: "Slow roasted tomato soup, basil cream, sourdough crostini",
      price: "€11",
      tag: "Popular",
    },
  ],
  Mains: [
    {
      name: "Tagliatelle al Ragù",
      description: "Hand-rolled pasta, slow-cooked beef ragù, aged parmesan",
      price: "€22",
      tag: "Chef's Pick",
    },
    {
      name: "Branzino al Forno",
      description: "Whole roasted sea bass, capers, olives, cherry tomatoes",
      price: "€28",
      tag: null,
    },
    {
      name: "Osso Buco Milanese",
      description: "Braised veal shank, saffron risotto, gremolata",
      price: "€32",
      tag: "Popular",
    },
    {
      name: "Risotto ai Funghi",
      description: "Wild mushroom risotto, truffle paste, crispy sage",
      price: "€20",
      tag: null,
    },
  ],
  Desserts: [
    {
      name: "Tiramisu della Casa",
      description: "Our signature recipe, espresso soaked, mascarpone cream",
      price: "€9",
      tag: "Chef's Pick",
    },
    {
      name: "Panna Cotta",
      description: "Vanilla bean panna cotta, wild berry compote",
      price: "€8",
      tag: "Popular",
    },
    {
      name: "Cannolo Siciliano",
      description: "Crispy shell, ricotta cream, candied orange, pistachios",
      price: "€9",
      tag: null,
    },
    {
      name: "Gelato Artigianale",
      description: "Three scoops of house-made gelato, seasonal flavours",
      price: "€7",
      tag: null,
    },
  ],
}

// ============================================================
// 🎓 TUTORIAL — TypeScript: keyof typeof
// menuData has 3 keys: "Starters", "Mains", "Desserts"
// keyof typeof menuData creates a TYPE that can ONLY be one of those 3 strings
// So TabType = "Starters" | "Mains" | "Desserts"
// This means TypeScript will yell at you if you try to set
// activeTab to something that doesn't exist in menuData
// It's a safety net — prevents typos and bugs
// ============================================================
type TabType = keyof typeof menuData

export default function Menu() {

  // ============================================================
  // 🎓 TUTORIAL — Two pieces of state in one component
  // We need to track TWO things here:
  // 1. visible — for the scroll animation (same pattern as About section)
  // 2. activeTab — which menu category the user has clicked
  // Each one is independent. Changing one doesn't affect the other.
  // ============================================================

  // Scroll animation switch — starts hidden, flips to visible on scroll
  const [visible, setVisible] = useState(false)

  // Tab state — "Starters" is the default tab when the page loads
  // TabType ensures this can only ever be "Starters", "Mains" or "Desserts"
  const [activeTab, setActiveTab] = useState<TabType>("Starters")

  // The ref that we attach to the section to watch when it enters the screen
  const ref = useRef<HTMLDivElement>(null)

  // ============================================================
  // 🎓 TUTORIAL — Same IntersectionObserver pattern as About
  // threshold: 0.1 means "fire when just 10% of the section is visible"
  // We use 0.1 here instead of 0.3 because this is a tall section
  // We want the animation to start a bit earlier as user scrolls in
  // ============================================================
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
    // ref={ref} attaches the "tag" to this element so the observer can watch it
    <section id="menu" ref={ref} className="bg-stone-50 py-16 md:py-24 lg:py-32 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Section header — fades in first */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease 0.1s", // 0.1s delay — animates first
          }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-stone-400" />
            <p
              style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-[10px] tracking-[0.4em] text-stone-400 uppercase"
            >
              What We Offer
            </p>
            <span className="w-8 h-[1px] bg-stone-400" />
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-5xl font-normal text-stone-900 mb-4"
          >
            Our Menu
          </h2>
          <p
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="text-stone-400 font-light text-sm tracking-wide max-w-md mx-auto"
          >
            Seasonal ingredients, traditional techniques, extraordinary flavours
          </p>
        </div>

        {/* ============================================================
            🎓 TUTORIAL — Tab buttons
            Object.keys(menuData) returns ["Starters", "Mains", "Desserts"]
            We .map() over them to create a button for each one automatically
            
            The magic: if you add a new category to menuData like "Drinks: [...]"
            a new tab button will appear HERE automatically — no extra code needed
            That's the power of driving your UI from data
            ============================================================ */}
        <div
          className="flex justify-center mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.8s ease 0.3s", // 0.3s delay — animates second
          }}
        >
          <div className="flex border-b border-stone-200">
            {(Object.keys(menuData) as TabType[]).map((tab) => (
              <button
                key={tab}
                // When clicked → update activeTab state → UI re-renders with new dishes
                onClick={() => setActiveTab(tab)}
                style={{ fontFamily: "'Jost', sans-serif" }}
                className={`px-10 py-3 text-[11px] tracking-[0.3em] uppercase transition-all duration-300 relative ${
                  // ============================================================
                  // 🎓 TUTORIAL — Conditional classes
                  // If this button's tab matches the activeTab state → dark text
                  // If not → grey text with hover effect
                  // This is how you highlight the "selected" tab visually
                  // ============================================================
                  activeTab === tab
                    ? "text-stone-900"
                    : "text-stone-400 hover:text-stone-600"
                }`}
              >
                {tab}
                {/* ============================================================
                    🎓 TUTORIAL — Conditional rendering with &&
                    The underline indicator only renders for the ACTIVE tab
                    "activeTab === tab && <span />" means:
                    "IF this is the active tab THEN render this span"
                    If it's not the active tab, nothing renders — no underline
                    This is one of the most common patterns in React
                    ============================================================ */}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-stone-900" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ============================================================
            🎓 TUTORIAL — Dynamic data rendering
            menuData[activeTab] looks up whichever array matches the current tab
            Example: if activeTab = "Mains" → menuData["Mains"] → array of 4 mains
            
            Then we .map() over that array to render each dish card
            When the user clicks a different tab:
            1. setActiveTab fires → activeTab changes
            2. React re-renders this section
            3. menuData[activeTab] now returns a different array
            4. New dish cards appear automatically
            
            This is React's core power — your UI always reflects your state
            ============================================================ */}
        <div className="grid md:grid-cols-2 gap-px bg-stone-200">
          {menuData[activeTab].map((item, index) => (
            <div
              key={item.name}
              className="bg-stone-50 p-8 hover:bg-white transition-colors duration-300"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                // ============================================================
                // 🎓 TUTORIAL — Staggered animation delay
                // Each card animates in slightly after the previous one
                // index 0 → delay 0.4s
                // index 1 → delay 0.5s
                // index 2 → delay 0.6s
                // index 3 → delay 0.7s
                // This creates a cascade effect instead of all appearing at once
                // 0.1 * index just multiplies the index by 0.1 to get the delay
                // ============================================================
                transition: `all 0.6s ease ${0.1 * index + 0.4}s`,
              }}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <h3
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-lg font-normal text-stone-900"
                  >
                    {item.name}
                  </h3>

                  {/* ============================================================
                      🎓 TUTORIAL — Conditional rendering again
                      item.tag is either a string like "Chef's Pick" or null
                      If it's null → nothing renders (no badge)
                      If it has a value → the badge renders with that text
                      This is cleaner than writing an if/else statement
                      ============================================================ */}
                  {item.tag && (
                    <span
                      style={{ fontFamily: "'Jost', sans-serif" }}
                      className="text-[8px] tracking-[0.2em] uppercase bg-stone-900 text-white px-2 py-1"
                    >
                      {item.tag}
                    </span>
                  )}
                </div>

                <span
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-lg text-stone-900 italic"
                >
                  {item.price}
                </span>
              </div>

              <p
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="text-stone-400 font-light text-sm leading-relaxed"
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA — fades in last */}
        <div
          className="text-center mt-14"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.8s ease 0.8s", // 0.8s delay — animates last
          }}
        >
          <button
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="border border-stone-900 text-stone-900 text-[11px] tracking-[0.3em] uppercase px-10 py-4 hover:bg-stone-900 hover:text-white transition-all duration-300"
          >
            View Full Menu
          </button>
        </div>

      </div>
    </section>
  )
}