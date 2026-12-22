
import { Routes, Route } from "react-router-dom";

// Pages
import Hero from "./section/Hero";
import About from "./section/About";
import Education from "./section/Education";
import Skills from "./section/Skills";
import Projects from "./section/Projects";
import Experience from "./section/Experience";
import ContactMe from "./Contact/Contact.Me";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/about" element={<About />} />
      <Route path="/education" element={<Education />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/experience" element={<Experience />} />
      <Route path="/contact" element={<ContactMe />} />
    </Routes>
  );
}

export default App;
