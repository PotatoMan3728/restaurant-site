import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Testimonials />
      <Footer />
    </main>
  )
}