import { Award, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { certifications } from "../data/certifications";

function Certifications() {
  return (
    <section id="certifications" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-indigo-400">
            Certifications
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Learning beyond the classroom.
          </h2>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {certifications.map((certificate, index) => (
            <motion.article
              key={certificate.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
            >
              <a href={certificate.credentialUrl} target="_blank" rel="noreferrer">
                <img
                  src={certificate.credentialUrl}
                  alt={`${certificate.title} certificate`}
                  className="mb-5 aspect-[4/3] w-full rounded-xl bg-white object-contain"
                />
              </a>

              <div className="flex gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-400/10">
                  <Award
                    size={20}
                    className="text-indigo-400"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap justify-between gap-3">
                    <h3 className="font-medium">
                      {certificate.title}
                    </h3>

                    <span className="text-xs text-white/30">
                      {certificate.year}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-indigo-400/80">
                    {certificate.issuer}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-white/45">
                    {certificate.description}
                  </p>

                  {certificate.credentialUrl && (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-xs text-white/50 hover:text-white"
                    >
                      View credential
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
