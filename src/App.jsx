import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ContactForm from "./components/ContactForm";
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

            <dl className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] p-6"><dt className="text-indigo-400">Languages</dt><dd className="mt-2 text-sm text-white/60">Python, Core Java, C++, JavaScript, TypeScript</dd></div>
              <div className="rounded-2xl border border-white/[0.08] p-6"><dt className="text-indigo-400">Web</dt><dd className="mt-2 text-sm text-white/60">FastAPI, REST APIs, React, Next.js, Tailwind CSS</dd></div>
              <div className="rounded-2xl border border-white/[0.08] p-6"><dt className="text-indigo-400">Machine Learning</dt><dd className="mt-2 text-sm text-white/60">Scikit-learn, XGBoost, Pandas, NumPy, Matplotlib, SHAP</dd></div>
              <div className="rounded-2xl border border-white/[0.08] p-6"><dt className="text-indigo-400">Generative AI</dt><dd className="mt-2 text-sm text-white/60">LLMs, NLP, Gemini API, Vertex AI, Semantic Matching</dd></div>
              <div className="rounded-2xl border border-white/[0.08] p-6"><dt className="text-indigo-400">Cloud &amp; Tools</dt><dd className="mt-2 text-sm text-white/60">Google Cloud, Git, GitHub, Render, Vercel, Firebase, Flutter</dd></div>
            </dl>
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

            <ContactForm />

            <div className="mt-8 flex flex-wrap gap-6 text-sm">
              <a href="mailto:singhshashankcg@gmail.com" className="text-indigo-400">singhshashankcg@gmail.com</a>
              <a href="https://www.linkedin.com/in/shashank-singh-2b85a02aa/" target="_blank" rel="noreferrer" className="text-indigo-400">LinkedIn</a>
              <a href="https://github.com/Shashank-sketchAl" target="_blank" rel="noreferrer" className="text-indigo-400">GitHub</a>
            </div>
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