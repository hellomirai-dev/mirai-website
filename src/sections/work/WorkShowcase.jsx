import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';

/**
 * Simple Editorial Portfolio Grid
 * Clean responsive showcase grid with hover preview and detail modal
 * — zero scroll locking or scroll-triggered pinning.
 */
export default function WorkShowcase({ projects }) {
  return (
    <>
      <section
        aria-label="Mirai creative portfolio showcase"
        className="pt-28 sm:pt-32 pb-20"
      >
        <div className="mirai-container">
          <SectionHeading
            as="h1"
            eyebrow="Our Work"
            title="Work that flirts"
            accent="with obsession."
            align="split"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-mirai-card-dark p-4 transition-all duration-300 hover:border-mirai-accent/60 hover:-translate-y-1"
              >
                <div>
                  <Link
                    to={`/work/${project.id}`}
                    aria-label={`View ${project.title}`}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 mirai-dummy-box">
                      <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-90 transition-transform duration-500 ease-editorial group-hover:scale-105 group-hover:opacity-100"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mirai-bg/85 via-transparent to-transparent"
                      />

                    </div>
                  </Link>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-mirai-text leading-snug">
                      {project.title}
                    </h2>
                    <Link
                      to={`/work/${project.id}`}
                      aria-label={`Open ${project.title}`}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-mirai-muted transition-colors hover:border-mirai-accent hover:text-mirai-accent"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="mt-1.5 font-mono text-[11px] text-mirai-muted">
                    {project.serviceType}
                  </p>
                </div>

              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
