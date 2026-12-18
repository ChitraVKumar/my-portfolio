import { MotionConfig } from "framer-motion";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Techs from "./components/Techs";

// Lesson: MotionConfig reducedMotion="user" turns off movement for visitors who
// asked their OS for less motion: one line of accessibility for the whole site.
const App = () => (
  <MotionConfig reducedMotion="user">
    <Navbar />
    <main className="mx-auto max-w-site overflow-x-clip px-6 lg:px-10">
      <Hero />
      <Services />
      <Projects />
      <Experience />
      <Techs />
      <About />
      <Contact />
    </main>
  </MotionConfig>
);

export default App;
