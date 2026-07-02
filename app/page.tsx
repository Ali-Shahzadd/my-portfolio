import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Background from "@/components/Background";
import Projects from "@/components/projects/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative z-10 text-white overflow-x-hidden">
      <Background />
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>
      <Skills />

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact />
      </section>

      
      <Footer />
    </main>
  );
}