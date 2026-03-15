"use client"

import { useEffect, useRef, useState } from "react"

export default function About() {
    // 🎓 TUTORIAL — Scroll Animation Pattern
    // Goal: make elements animate in ONLY when the user scrolls to them
    // You'll reuse this exact pattern on every section for the rest of your career

    // Step 1 — The visibility switch
    // Same concept as the Hero. Starts false (hidden), flips to true (visible)
    // But this time it won't flip on page load — it flips when the user SCROLLS to it
    const [visible, setVisible] = useState(false)
    // Step 2 — The ref (reference)
    // Think of this as attaching a "tag" to a real DOM element
    // It gives JavaScript a direct handle to that specific HTML element
    // <HTMLDivElement> just tells TypeScript "this ref will point to a div"
    // null means it's empty until the component loads
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // Step 3 — The IntersectionObserver
        // This is a built-in browser tool that watches an element and asks:
        // "Has this element entered the screen yet?"
        // It fires a callback function every time the answer changes
        const observer = new IntersectionObserver(
            // Step 4 — The callback
            // 'entry' is an object the browser gives us with info about the element
            // We destructure it with [entry] because the browser actually sends an array of entries
            ([entry]) => {
                // Step 5 — The check
                // entry.isIntersecting means "is this element visible on screen right now?"
                // If yes → flip the switch to true → animations trigger
                // We don't flip back to false on purpose — we only want it to animate ONCE when it first comes into view
                if (entry.isIntersecting) setVisible(true)
            },
            // Step 6 — The options
            // threshold: 0.3 means "only fire when 30% of the element is visible"
            // So it won't trigger immediately when just 1px enters the screen
            // It waits until a decent chunk is visible — feels more natural
            { threshold: 0.3 }
        )
        // Step 7 — Start watching
        // ref.current is the actual div element the ref is attached to
        // We check if it exists first (ref.current could still be null briefly)
        // observer.observe() tells the browser "start watching THIS element"
        if (ref.current) observer.observe(ref.current)
        // Step 8 — Cleanup
        // Same idea as the scroll listener in the Navbar
        // When this component leaves the page, stop the observer
        // observer.disconnect() stops watching ALL elements at once
        return () => observer.disconnect()
    }, [])

    return (
        // Step 9 — Connecting ref to the actual element
        // Notice on the <section> tag we have ref={ref}
        // This is how we "attach the tag" to the real HTML element
        // Now the observer knows exactly which element to watch
        <section id="about" ref={ref} className="bg-white py-16 md:py-24 lg:py-32 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">

                {/* Left — Image stack */}
                <div className="relative h-[550px]">
                    {/* Back image */}
                    <div
                        className="absolute top-0 left-0 w-4/5 h-4/5 bg-cover bg-center"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80')`,
                            opacity: visible ? 1 : 0,
                            transform: visible ? "translateX(0)" : "translateX(-40px)",
                            transition: "all 1s ease 0.2s",
                        }}
                    />
                    {/* Front image */}
                    <div
                        className="absolute bottom-0 right-0 w-3/5 h-3/5 bg-cover bg-center border-8 border-white shadow-2xl"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80')`,
                            opacity: visible ? 1 : 0,
                            transform: visible ? "translateX(0)" : "translateX(40px)",
                            transition: "all 1s ease 0.5s",
                        }}
                    />
                    {/* Years badge */}
                    <div
                        className="absolute top-8 right-0 bg-stone-900 text-white w-28 h-28 flex flex-col items-center justify-center"
                        style={{
                            opacity: visible ? 1 : 0,
                            transition: "opacity 1s ease 0.8s",
                        }}
                    >
                        <span style={{ fontFamily: "'Playfair Display', serif" }}
                            className="text-4xl font-normal leading-none">25</span>
                        <span style={{ fontFamily: "'Jost', sans-serif" }}
                            className="text-[9px] tracking-[0.3em] uppercase text-stone-300 mt-1">Years</span>
                    </div>
                </div>

                {/* Right — Text content */}
                <div
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(40px)",
                        transition: "all 1s ease 0.4s",
                    }}
                >
                    {/* Label */}
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-[1px] bg-stone-400" />
                        <p style={{ fontFamily: "'Jost', sans-serif" }}
                            className="text-[10px] tracking-[0.4em] text-stone-400 uppercase">
                            Our Story
                        </p>
                    </div>

                    {/* Heading */}
                    <h2
                        style={{ fontFamily: "'Playfair Display', serif" }}
                        className="text-5xl font-normal text-stone-900 leading-tight mb-6"
                    >
                        A Family Recipe
                        <span className="block italic font-light">Passed Down</span>
                    </h2>

                    {/* Divider */}
                    <div className="w-12 h-[1px] bg-stone-300 mb-6" />

                    {/* Body text */}
                    <p style={{ fontFamily: "'Jost', sans-serif" }}
                        className="text-stone-500 font-light leading-relaxed mb-4 text-[15px]">
                        Founded in 1998 by the Russo family, Bella Roma was born from a simple
                        belief — that great food brings people together. What started as a small
                        trattoria in the heart of the city has grown into a beloved institution.
                    </p>
                    <p style={{ fontFamily: "'Jost', sans-serif" }}
                        className="text-stone-500 font-light leading-relaxed mb-10 text-[15px]">
                        Every dish we serve carries the soul of southern Italy — slow-cooked
                        sauces, handmade pasta, and ingredients sourced fresh every single morning.
                    </p>

                    {/* Stats row */}
                    <div className="grid grid-cols-3 gap-6 pt-8 border-t border-stone-100">
                        {[
                            { number: "25+", label: "Years of passion" },
                            { number: "80+", label: "Dishes on menu" },
                            { number: "12k", label: "Happy guests" },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <p style={{ fontFamily: "'Playfair Display', serif" }}
                                    className="text-3xl font-normal text-stone-900 mb-1">
                                    {stat.number}
                                </p>
                                <p style={{ fontFamily: "'Jost', sans-serif" }}
                                    className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-light">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}