import { ArrowUpRight, Circle } from "lucide-react";
import { motion } from "framer-motion";

function CurrentlyBuilding() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-8 md:p-12"
        >
          <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-indigo-500/[0.07] blur-[100px]" />

          <div className="relative">
            <div className="mb-8 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-white/35">
              <Circle
                size={8}
                className="fill-emerald-400 text-emerald-400"
              />
              Currently Building
            </div>

            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-sm text-indigo-400">
                  Research / Development
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                  ASD + GenAI Research
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-white/50">
                  Exploring early autism screening using machine
                  learning, SHAP-based analysis and grounded
                  generative AI.
                </p>
              </div>

              <a
                href="#research"
                className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
              >
                Explore research
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CurrentlyBuilding;
