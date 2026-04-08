import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-300 tracking-wide">
          &copy; {new Date().getFullYear()} Gustave Andreani. Conçu et développé avec soin.
        </p>
      </footer>
    </main>
  );
}
