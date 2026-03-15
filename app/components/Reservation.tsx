"use client"

import { useEffect, useRef, useState } from "react"

// ============================================================
// 🎓 TUTORIAL — TypeScript Interface for form data
// An interface is like a blueprint that describes the SHAPE of an object
// It tells TypeScript exactly what fields our form has and their types
// This prevents bugs — if you try to add a field that isn't here
// TypeScript will immediately warn you
// ============================================================
interface FormData {
    name: string
    email: string
    phone: string
    date: string
    time: string
    guests: string
    message: string
}

const timeSlots = [
    "12:00", "12:30", "13:00", "13:30",
    "14:00", "18:00", "18:30", "19:00",
    "19:30", "20:00", "20:30", "21:00",
]

export default function Reservation() {
    const [visible, setVisible] = useState(false)

    // ============================================================
    // 🎓 TUTORIAL — Controlled form state
    // Instead of letting the browser handle form values on its own
    // React tracks every single field in real time using useState
    // This is called a "controlled form"
    //
    // Benefits:
    // 1. You always know exactly what the user typed
    // 2. You can validate before submitting
    // 3. You can reset all fields at once easily
    // 4. You can show live feedback as they type
    //
    // We store ALL fields in ONE state object instead of
    // creating a separate useState for each field
    // formData.name, formData.email etc. access each field
    // ============================================================
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "",
        message: "",
    })

    // ============================================================
    // 🎓 TUTORIAL — Submission state
    // We track two extra things:
    // submitted — did the form go through? → show success message
    // loading — is it currently submitting? → show loading state on button
    // ============================================================
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)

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

    // ============================================================
    // 🎓 TUTORIAL — Single handler for ALL inputs
    // Instead of writing a separate onChange function for every field
    // we write ONE function that handles them all
    //
    // e.target.name  → which field changed (matches the name="..." on the input)
    // e.target.value → what the user typed
    //
    // The spread operator ...prev keeps all existing field values
    // and only updates the one field that changed
    // Example: user types in email field →
    // { name: "John", email: "new@email.com", phone: "", ... }
    // Only email updated, everything else stayed the same
    // ============================================================
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    // ============================================================
    // 🎓 TUTORIAL — Form submission handler
    // e.preventDefault() stops the browser's default behaviour
    // which would be to refresh the whole page on submit
    // We take over and handle it ourselves with JavaScript
    //
    // Right now we just simulate a 1.5s loading delay
    // In a real project you'd send this data to your FastAPI backend
    // or a service like Resend to email the restaurant owner
    // ============================================================
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulating an API call — replace this with a real fetch() later
        await new Promise((resolve) => setTimeout(resolve, 1500))

        setLoading(false)
        setSubmitted(true)
    }

    return (
        <section id="reservation" ref={ref} className="bg-white py-16 md:py-24 lg:py-32 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-start">

                {/* Left — Info side */}
                <div
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(30px)",
                        transition: "all 0.8s ease 0.1s",
                    }}
                >
                    {/* Section label */}
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-[1px] bg-stone-400" />
                        <p
                            style={{ fontFamily: "'Jost', sans-serif" }}
                            className="text-[10px] tracking-[0.4em] text-stone-400 uppercase"
                        >
                            Book a Table
                        </p>
                    </div>

                    {/* Heading */}
                    <h2
                        style={{ fontFamily: "'Playfair Display', serif" }}
                        className="text-5xl font-normal text-stone-900 leading-tight mb-6"
                    >
                        Join Us for
                        <span className="block italic font-light">an Experience</span>
                    </h2>

                    <div className="w-12 h-[1px] bg-stone-300 mb-6" />

                    <p
                        style={{ fontFamily: "'Jost', sans-serif" }}
                        className="text-stone-500 font-light leading-relaxed text-[15px] mb-12"
                    >
                        Reserve your table at Bella Roma and let us take care of the rest.
                        Whether it's a romantic dinner, a family celebration, or a business
                        lunch — we'll make it unforgettable.
                    </p>

                    {/* Info blocks */}
                    {[
                        {
                            label: "Opening Hours",
                            value: "Mon – Fri: 12:00 – 22:00",
                            sub: "Sat – Sun: 11:00 – 23:00",
                        },
                        {
                            label: "Location",
                            value: "Via Roma 24, Milan",
                            sub: "Italy 20121",
                        },
                        {
                            label: "Reservations",
                            value: "+39 02 1234 5678",
                            sub: "info@bellaroma.com",
                        },
                    ].map((item) => (
                        <div key={item.label} className="mb-8">
                            <p
                                style={{ fontFamily: "'Jost', sans-serif" }}
                                className="text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-1"
                            >
                                {item.label}
                            </p>
                            <p
                                style={{ fontFamily: "'Playfair Display', serif" }}
                                className="text-stone-900 text-lg"
                            >
                                {item.value}
                            </p>
                            <p
                                style={{ fontFamily: "'Jost', sans-serif" }}
                                className="text-stone-400 text-sm font-light"
                            >
                                {item.sub}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Right — Form side */}
                <div
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(30px)",
                        transition: "all 0.8s ease 0.3s",
                    }}
                >
                    {/* ============================================================
              🎓 TUTORIAL — Conditional rendering for success state
              If submitted is true → show the thank you message
              If submitted is false → show the form
              This is the same && pattern you learned in the Menu section
              but using a ternary (? :) instead because we have TWO outcomes
              condition ? "if true show this" : "if false show this"
              ============================================================ */}
                    {submitted ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-20 border border-stone-100">
                            <div className="w-16 h-16 border border-stone-900 flex items-center justify-center mb-6">
                                <span className="text-2xl">✓</span>
                            </div>
                            <h3
                                style={{ fontFamily: "'Playfair Display', serif" }}
                                className="text-3xl font-normal text-stone-900 mb-3"
                            >
                                Thank You
                            </h3>
                            <p
                                style={{ fontFamily: "'Jost', sans-serif" }}
                                className="text-stone-400 font-light text-sm leading-relaxed max-w-xs"
                            >
                                Your reservation request has been received. We'll confirm your
                                table within 24 hours.
                            </p>
                            {/* Reset button — clears the form and goes back */}
                            <button
                                onClick={() => {
                                    setSubmitted(false)
                                    setFormData({
                                        name: "", email: "", phone: "",
                                        date: "", time: "", guests: "", message: "",
                                    })
                                }}
                                style={{ fontFamily: "'Jost', sans-serif" }}
                                className="mt-8 text-[11px] tracking-[0.3em] uppercase text-stone-400 hover:text-stone-900 transition-colors underline underline-offset-4"
                            >
                                Make Another Reservation
                            </button>
                        </div>
                    ) : (
                        // ============================================================
                        // 🎓 TUTORIAL — The actual form
                        // onSubmit calls our handleSubmit function
                        // Each input has:
                        //   name="..."     → matches the FormData interface field name
                        //   value={formData.name} → React controls the value (controlled input)
                        //   onChange={handleChange} → our single handler updates state on every keystroke
                        // This trio (name, value, onChange) is the controlled input pattern
                        // ============================================================
                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Name + Phone row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label
                                        style={{ fontFamily: "'Jost', sans-serif" }}
                                        className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2"
                                    >
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Smith"
                                        style={{ fontFamily: "'Jost', sans-serif" }}
                                        className="w-full border border-stone-200 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-300 focus:outline-none focus:border-stone-900 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label
                                        style={{ fontFamily: "'Jost', sans-serif" }}
                                        className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2"
                                    >
                                        Phone *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+1 234 567 890"
                                        style={{ fontFamily: "'Jost', sans-serif" }}
                                        className="w-full border border-stone-200 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-300 focus:outline-none focus:border-stone-900 transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    style={{ fontFamily: "'Jost', sans-serif" }}
                                    className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2"
                                >
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    style={{ fontFamily: "'Jost', sans-serif" }}
                                    className="w-full border border-stone-200 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-300 focus:outline-none focus:border-stone-900 transition-colors"
                                />
                            </div>

                            {/* Date + Guests row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label
                                        style={{ fontFamily: "'Jost', sans-serif" }}
                                        className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2"
                                    >
                                        Date *
                                    </label>
                                    <input
                                        type="date"
                                        name="date"
                                        required
                                        value={formData.date}
                                        onChange={handleChange}
                                        style={{ fontFamily: "'Jost', sans-serif" }}
                                        className="w-full border border-stone-200 px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label
                                        style={{ fontFamily: "'Jost', sans-serif" }}
                                        className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2"
                                    >
                                        Guests *
                                    </label>
                                    {/* ============================================================
                      🎓 TUTORIAL — Select dropdown
                      Works exactly the same as an input
                      name, value, onChange — the same controlled input pattern
                      The value starts as "" (empty) so the placeholder shows
                      ============================================================ */}
                                    <select
                                        name="guests"
                                        required
                                        value={formData.guests}
                                        onChange={handleChange}
                                        style={{ fontFamily: "'Jost', sans-serif" }}
                                        className="w-full border border-stone-200 px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors bg-white"
                                    >
                                        <option value="" disabled>Select</option>
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                            <option key={n} value={n}>
                                                {n} {n === 1 ? "Guest" : "Guests"}
                                            </option>
                                        ))}
                                        <option value="9+">9+ Guests</option>
                                    </select>
                                </div>
                            </div>

                            {/* Time slots */}
                            <div>
                                <label
                                    style={{ fontFamily: "'Jost', sans-serif" }}
                                    className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2"
                                >
                                    Preferred Time *
                                </label>
                                {/* ============================================================
                    🎓 TUTORIAL — Custom button group instead of a dropdown
                    This looks WAY more premium than a plain <select>
                    Clicking a time button sets formData.time to that value
                    The selected one gets a dark background — same active pattern
                    as the menu tabs
                    ============================================================ */}
                                <div className="grid grid-cols-4 gap-2">
                                    {timeSlots.map((slot) => (
                                        <button
                                            type="button"
                                            key={slot}
                                            onClick={() =>
                                                setFormData((prev) => ({ ...prev, time: slot }))
                                            }
                                            style={{ fontFamily: "'Jost', sans-serif" }}
                                            className={`py-2 text-[11px] tracking-wider border transition-all duration-200 ${formData.time === slot
                                                    ? "bg-stone-900 text-white border-stone-900"
                                                    : "border-stone-200 text-stone-500 hover:border-stone-400"
                                                }`}
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Special requests */}
                            <div>
                                <label
                                    style={{ fontFamily: "'Jost', sans-serif" }}
                                    className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-2"
                                >
                                    Special Requests
                                </label>
                                <textarea
                                    name="message"
                                    rows={3}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Allergies, special occasions, seating preferences..."
                                    style={{ fontFamily: "'Jost', sans-serif" }}
                                    className="w-full border border-stone-200 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-300 focus:outline-none focus:border-stone-900 transition-colors resize-none"
                                />
                            </div>

                            {/* Submit button */}
                            <button
                                type="submit"
                                disabled={loading}
                                style={{ fontFamily: "'Jost', sans-serif" }}
                                className="w-full bg-stone-900 text-white text-[11px] tracking-[0.3em] uppercase py-4 hover:bg-stone-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {/* ============================================================
                    🎓 TUTORIAL — Ternary in JSX
                    loading is true → show "Confirming..."
                    loading is false → show "Request Reservation"
                    Simple but makes the form feel professional and responsive
                    ============================================================ */}
                                {loading ? "Confirming..." : "Request Reservation"}
                            </button>

                        </form>
                    )}
                </div>

            </div>
        </section>
    )
}