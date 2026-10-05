import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const technologies = [
  "Machine Learning",
  "GenAI",
  "Agentic AI",
  "Python",
  "FastAPI",
  "XGBoost",
  "SHAP",
];

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-indigo-400">
            AI / ML Engineer & Builder
          </p>

          <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-7xl lg:text-8xl">
            Hi, I'm
            <br />
            <span className="text-white">Shashank Singh.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/55 md:text-xl">
            I build machine-learning and GenAI systems that turn real-world
            data into useful, deployable products.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
            >
              Explore My Work
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#journey"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-white/70 transition hover:border-white/20 hover:text-white"
            >
              My Journey
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="mt-14 flex max-w-3xl flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs text-white/55"
              >
                {technology}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
