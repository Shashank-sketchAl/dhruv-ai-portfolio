import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CurrentlyBuilding from "./components/CurrentlyBuilding";
import CodeJourney from "./components/CodeJourney";
import FeaturedProjects from "./components/FeaturedProjects";
import Research from "./components/Research";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import ProjectDetails from "./pages/ProjectDetails";

function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <main>
        <Hero />

        <CurrentlyBuilding />

        <CodeJourney />

        <FeaturedProjects />

        <Research />

        <Achievements />

        <Certifications />

        <section id="skills" className="px-6 py-28">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm uppercase tracking-[0.25em] text-indigo-400">
              Technical Arsenal
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Tools I work with.
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-white/50">
              Machine learning, Python, data science, GenAI,
              agentic AI, backend development and modern AI tooling.
            </p>
          </div>
        </section>

        <section id="contact" className="px-6 py-28">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm uppercase tracking-[0.25em] text-indigo-400">
              Contact
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Let's build something.
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-white/50">
              Open to conversations around AI, machine learning,
              research and interesting technical projects.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects/:id"
          element={<ProjectDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;