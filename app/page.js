import Nav, { ScrollProgress } from "./components/portfolio/nav";
import Hero, { Marquee } from "./components/portfolio/hero";
import { About, Education, Experience, Projects, Skills } from "./components/portfolio/sections";
import Contact, { Footer } from "./components/portfolio/contact";
import CommandPalette from "./components/portfolio/commandpalette";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
