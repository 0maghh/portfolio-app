import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <section id="hero" className="min-h-screen flex items-center">
        <Hero />
      </section>

      <section id="about" className="py-24 scroll-mt-20">
        <About />
      </section>

      <section id="skills" className="py-24 scroll-mt-20">
        <Skills />
      </section>

      <section id="certificates" className="py-24 scroll-mt-20">
        <Certificates />
      </section>

      <section id="projects" className="py-24 scroll-mt-20">
        <Projects />
      </section>

      <section id="contact" className="py-24 scroll-mt-20 mb-16">
        <Contact />
      </section>
    </main>
  );
}

