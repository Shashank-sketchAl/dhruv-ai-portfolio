import { motion } from "framer-motion";
import { journey } from "../data/journey";

function CodeJourney() {
  return (
    <section id="journey" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-indigo-400">
            The Journey
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            From code to AI.
          </h2>

          <p className="mt-5 leading-7 text-white/50">
            How my interests have evolved from programming and
            problem solving into machine learning, GenAI, agentic
            systems and AI research.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10" />

          <div className="space-y-12">
            {journey.map((item, index) => (
              <motion.article
                key={`${item.year}-${item.title}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                className="relative pl-12"
              >
                <div className="absolute left-0 top-1 h-8 w-8 rounded-full border border-indigo-400/30 bg-black p-2">
                  <div className="h-full w-full rounded-full bg-indigo-400" />
                </div>

                <p className="text-sm font-medium text-indigo-400">
                  {item.year}
                </p>

                <h3 className="mt-2 text-xl font-medium">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-2xl leading-7 text-white/50">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-white/[0.04] px-3 py-1.5 text-xs text-white/40"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CodeJourney;