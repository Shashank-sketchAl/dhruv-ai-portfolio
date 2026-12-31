import { ArrowUpRight, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { achievements } from "../data/achievements";

function Achievements() {
  return (
    <section id="achievements" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-indigo-400">
            Achievements
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Things worth remembering.
          </h2>

          <p className="mt-5 leading-7 text-white/50">
            Milestones, challenges and experiences that have shaped my
            journey in AI and machine learning.
          </p>
        </div>

        <div className="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {achievements.map((achievement, index) => (
            <motion.article
              key={achievement.id}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: index * 0.04,
              }}
              className="group grid gap-5 py-7 md:grid-cols-[80px_1fr_100px] md:items-center"
            >
              <span className="font-mono text-sm text-white/20">
                {achievement.number}
              </span>

              <div>
                <h3 className="text-xl font-medium">
                  {achievement.title}
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/45">
                  {achievement.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 md:justify-end">
                <span className="text-xs text-white/25">
                  {achievement.year}
                </span>

                <Trophy
                  size={18}
                  className="text-indigo-400/60 transition group-hover:text-indigo-400"
                />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 inline-flex items-center gap-2 text-sm text-white/30">
          More achievements will be added as they happen.
          <ArrowUpRight size={14} />
        </div>
      </div>
    </section>
  );
}

export default Achievements;