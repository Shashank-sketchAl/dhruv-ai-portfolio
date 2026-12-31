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
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/[0.08] blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.35em] text-indigo-400 md:text-sm">
            AI / ML Engineer & Builder
          </p>

          <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.045em] md:text-7xl lg:text-[6.5rem]">
            Hi, I'm
            <br />
            <span>Shashank Singh.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-7 text-white/50 md:text-lg">
            I build machine-learning and GenAI systems that turn
            real-world data into useful, deployable products.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
            >
              Explore My Work
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="#journey"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-white/70 transition hover:border-white/20 hover:text-white"
            >
              My Journey
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-5 text-sm text-white/60">
            <a href="/Shashank_Singh_Resume.pdf" download className="hover:text-white">Download Resume</a>
            <a href="https://github.com/Shashank-sketchAl" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href="https://www.linkedin.com/in/shashank-singh-2b85a02aa/" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
          </div>

          <div className="mt-12 flex max-w-3xl flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3.5 py-2 text-xs text-white/45"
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
