import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="app-container">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <div className="main-content">
        {/* Geometric background */}
        <div className="geometric-bg">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
        </div>

        {/* Content */}
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}

export default App;
