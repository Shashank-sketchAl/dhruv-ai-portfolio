import { ArrowUpRight, FlaskConical } from "lucide-react";
import { motion } from "framer-motion";
import { research } from "../data/research";

function Research() {
  return (
    <section id="research" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-indigo-400">
            Research
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Questions I'm exploring.
          </h2>

          <p className="mt-5 leading-7 text-white/50">
            Beyond building applications, I'm interested in understanding
            how AI systems can be made more useful, interpretable and
            grounded in real-world problems.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {research.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 transition hover:border-white/[0.14]"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-sm text-white/20">
                  {item.number}
                </span>

                <FlaskConical
                  size={20}
                  className="text-indigo-400/70"
                />
              </div>

              <p className="mt-10 text-xs uppercase tracking-[0.2em] text-indigo-400">
                {item.type}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                {item.title}
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/50">
                {item.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.areas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-white/[0.07] px-3 py-1.5 text-xs text-white/40"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-2 text-sm text-white/45 transition group-hover:text-white">
                Research in progress
                <ArrowUpRight size={15} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Research;
