import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CurrentlyBuilding from "./components/CurrentlyBuilding";
import CodeJourney from "./components/CodeJourney";

function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <main>
        <Hero />

        <CurrentlyBuilding />

        <CodeJourney />

        <section
          id="projects"
          className="min-h-[60vh] px-6 py-28"
        >
          <div className="mx-auto max-w-7xl">
            <p className="text-sm uppercase tracking-[0.25em] text-indigo-400">
              Coming next
            </p>

            <h2 className="mt-4 text-4xl font-semibold">
              Featured Projects
            </h2>

            <p className="mt-4 max-w-2xl text-white/50">
              Machine learning, GenAI, agentic AI and research projects
              that represent my current technical direction.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
