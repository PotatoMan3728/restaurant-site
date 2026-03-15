"use client"

import { useEffect, useRef, useState } from "react"

// ============================================================
// 🎓 TUTORIAL — Data Structure for Gallery
// Same principle as the menu — data lives at the top, separate from UI
// We're using Unsplash URLs for now — for a real client you'd
// replace these with their actual food/restaurant photos
// Each image has an 'id' so React can track them efficiently in .map()
// ============================================================
const images = [
    {
        id: 1,
        url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
        label: "The Dining Room",
    },
    {
        id: 2,
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        label: "Signature Dishes",
    },
    {
        id: 3,
        url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
        label: "Fresh Ingredients",
    },
    {
        id: 4,
        url: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80",
        label: "Chef's Creations",
    },
    {
        id: 5,
        url: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80",
        label: "Handcrafted Pasta",
    },
    {
        id: 6,
        url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
        label: "Fine Wine Selection",
    },
]

export default function Gallery() {
    // Scroll animation switch — same pattern as every other section
    const [visible, setVisible] = useState(false)

    // ============================================================
    // 🎓 TUTORIAL — Lightbox state
    // A lightbox is when you click an image and it opens fullscreen
    // We track WHICH image is open using its index number
    // null means no image is open (lightbox is closed)
    // If selectedImage = 2, it means the 3rd image is open (arrays start at 0)
    // ============================================================
    const [selectedImage, setSelectedImage] = useState<number | null>(null)

    const ref = useRef<HTMLDivElement>(null)

    // Same IntersectionObserver pattern as every section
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

    // ============================================================
    // 🎓 TUTORIAL — Keyboard support
    // Professional sites let users close the lightbox with Escape key
    // and navigate images with arrow keys — not just by clicking
    // This useEffect listens for keydown events on the whole window
    // Notice the dependency array has [selectedImage] not []
    // That means it re-runs every time selectedImage changes
    // Why? Because we need the latest selectedImage value inside the handler
    // ============================================================
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // If no image is open, do nothing
            if (selectedImage === null) return

            if (e.key === "Escape") {
                // Close the lightbox
                setSelectedImage(null)
            }
            if (e.key === "ArrowRight") {
                // Go to next image — wraps back to 0 when at the last image
                setSelectedImage((prev) =>
                    prev === null ? 0 : (prev + 1) % images.length
                )
            }
            if (e.key === "ArrowLeft") {
                // Go to previous image — wraps to last image when at index 0
                setSelectedImage((prev) =>
                    prev === null ? 0 : (prev - 1 + images.length) % images.length
                )
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        // Cleanup — remove listener when component unmounts or selectedImage changes
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [selectedImage])

    return (
        <>
            <section id="gallery" ref={ref} className="bg-white py-16 md:py-24 lg:py-32 px-6">
                <div className="max-w-6xl mx-auto">

                    {/* Section header — same pattern as every section */}
                    <div
                        className="text-center mb-16"
                        style={{
                            opacity: visible ? 1 : 0,
                            transform: visible ? "translateY(0)" : "translateY(30px)",
                            transition: "all 0.8s ease 0.1s",
                        }}
                    >
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <span className="w-8 h-[1px] bg-stone-400" />
                            <p
                                style={{ fontFamily: "'Jost', sans-serif" }}
                                className="text-[10px] tracking-[0.4em] text-stone-400 uppercase"
                            >
                                Visual Stories
                            </p>
                            <span className="w-8 h-[1px] bg-stone-400" />
                        </div>
                        <h2
                            style={{ fontFamily: "'Playfair Display', serif" }}
                            className="text-5xl font-normal text-stone-900 mb-4"
                        >
                            Our Gallery
                        </h2>
                        <p
                            style={{ fontFamily: "'Jost', sans-serif" }}
                            className="text-stone-400 font-light text-sm tracking-wide max-w-md mx-auto"
                        >
                            Every plate is a canvas. Every corner tells a story.
                        </p>
                    </div>

                    {/* ============================================================
              🎓 TUTORIAL — CSS Grid with different sized cells
              grid-cols-3 creates 3 equal columns
              But we use CSS classes on specific items to make some span
              2 columns wide — creating a more dynamic, magazine-style layout
              This is called a "masonry-style" grid and it looks way more
              professional than a boring equal grid
              ============================================================ */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {images.map((image, index) => (
                            <div
                                key={image.id}
                                // ============================================================
                                // 🎓 TUTORIAL — Dynamic grid spanning
                                // index === 0 → first image spans 2 columns (big feature image)
                                // index === 3 → fourth image also spans 2 columns
                                // All others take 1 column
                                // This creates visual rhythm — big, small, small, big, small, small
                                // ============================================================
                                className={`relative overflow-hidden cursor-pointer group ${index === 0 || index === 3 ? "md:col-span-2" : "col-span-1"
                                    }`}
                                style={{
                                    opacity: visible ? 1 : 0,
                                    transform: visible ? "translateY(0)" : "translateY(30px)",
                                    // Staggered delay — each image animates in after the previous
                                    transition: `all 0.7s ease ${0.1 * index + 0.2}s`,
                                }}
                                // onClick stores which image was clicked by its index
                                onClick={() => setSelectedImage(index)}
                            >
                                {/* Image */}
                                <img
                                    src={image.url}
                                    alt={image.label}
                                    className="w-full h-64 object-cover
                    group-hover:scale-110
                    transition-transform duration-700"
                                />

                                {/* ============================================================
                    🎓 TUTORIAL — Hover overlay
                    This dark overlay + label is INVISIBLE by default
                    opacity-0 means completely transparent
                    group-hover:opacity-100 means when the PARENT div is hovered
                    THIS element becomes fully visible
                    'group' on the parent + 'group-hover' on the child
                    is a Tailwind pattern for controlling children on parent hover
                    ============================================================ */}
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                                    <div>
                                        <p
                                            style={{ fontFamily: "'Jost', sans-serif" }}
                                            className="text-[9px] tracking-[0.4em] uppercase text-white/60 mb-1"
                                        >
                                            View Photo
                                        </p>
                                        <p
                                            style={{ fontFamily: "'Playfair Display', serif" }}
                                            className="text-white text-lg font-normal italic"
                                        >
                                            {image.label}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ============================================================
          🎓 TUTORIAL — Lightbox / Modal
          This renders OUTSIDE the section, directly in the DOM
          It only appears when selectedImage is NOT null
          selectedImage !== null && (...) means:
          "IF an image is selected THEN render this entire overlay"
          
          The overlay sits on top of everything using:
          fixed — positions relative to the viewport (not the page)
          inset-0 — stretches to all 4 edges of the screen
          z-[100] — sits above everything including the navbar (z-50)
          ============================================================ */}
            {selectedImage !== null && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
                    // Clicking the dark background closes the lightbox
                    onClick={() => setSelectedImage(null)}
                >

                    {/* ============================================================
              🎓 TUTORIAL — Stopping event propagation
              The image and controls are INSIDE the overlay div
              Without stopPropagation, clicking the image would also
              trigger the onClick on the parent overlay (closing it)
              e.stopPropagation() says "stop this click from bubbling up
              to the parent element" — so clicking the image does nothing
              except what we specifically tell it to do
              ============================================================ */}
                    <div className="relative max-w-4xl w-full mx-4 md:mx-6" onClick={(e) => e.stopPropagation()}>
                        {/* The full size image */}
                        <img
                            src={images[selectedImage].url}
                            alt={images[selectedImage].label}
                            className="w-full max-h-[60vh] object-contain"
                        />

                        {/* Image label */}
                        <p
                            style={{ fontFamily: "'Playfair Display', serif" }}
                            className="text-white text-center mt-4 text-xl italic font-light"
                        >
                            {images[selectedImage].label}
                        </p>

                        {/* Image counter e.g. "2 / 6" */}
                        <p
                            style={{ fontFamily: "'Jost', sans-serif" }}
                            className="text-white/40 text-center text-[10px] tracking-[0.3em] uppercase mt-2"
                        >
                            {selectedImage + 1} / {images.length}
                        </p>

                        {/* Close button */}
                        <button
                            className="absolute -top-12 right-0 text-white/60 hover:text-white text-sm tracking-[0.3em] uppercase"
                            style={{ fontFamily: "'Jost', sans-serif" }}
                            onClick={() => setSelectedImage(null)}
                        >
                            Close ✕
                        </button>

                        {/* Previous arrow */}
                        {/* Previous arrow */}
                        <button
                            className="absolute left-2 md:-translate-x-14 md:left-0 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-3xl transition-colors bg-black/50 w-10 h-10 flex items-center justify-center"
                            onClick={() =>
                                setSelectedImage(
                                    (selectedImage - 1 + images.length) % images.length
                                )
                            }
                        >
                            ←
                        </button>

                        {/* Next arrow */}
                        <button
                            className="absolute right-2 md:translate-x-14 md:right-0 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-3xl transition-colors bg-black/50 w-10 h-10 flex items-center justify-center"
                            onClick={() =>
                                setSelectedImage((selectedImage + 1) % images.length)
                            }
                        >
                            →
                        </button>

                    </div>
                </div>
            )}
        </>
    )
}