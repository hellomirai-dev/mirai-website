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
            {projects.map((project) => {
              const titleParts = project.title.split(' ');
              const titleFirst = titleParts[0];
              const titleSecond = titleParts.slice(1).join(' ');

              return (
                <article key={project.id}>
                  <Link
                    to={`/work/${project.id}`}
                    aria-label={`View ${project.title}`}
                    className="group relative block aspect-[16/10] overflow-hidden rounded-lg border border-white/12 bg-mirai-bg text-left"
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"
                    />
                    <span className="absolute left-5 top-5 font-mono text-xs text-white/75 sm:left-6 sm:top-6">
                      {project.index}
                    </span>
                    <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
                      <p className="mb-2 font-mono-label text-white/70">
                        {project.serviceType}
                      </p>
                      <h2 className="font-display text-4xl font-bold leading-[0.88] text-white sm:text-5xl">
                        <span className="block">{titleFirst}</span>
                        {titleSecond && (
                          <span className="mt-1 block text-mirai-accent">
                            {titleSecond}
                          </span>
                        )}
                      </h2>
                    </div>
                    <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/35 text-white transition-colors group-hover:border-mirai-accent group-hover:text-mirai-accent">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
