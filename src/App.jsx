import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { personalInfo } from "./data/portfolio";

function App() {
  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer className="border-t border-zinc-900 py-8 px-6 text-center text-xs sm:text-sm text-zinc-500">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. Engineered with React &amp; Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}

export default App;
