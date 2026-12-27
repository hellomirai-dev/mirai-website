import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import { portfolioProjects } from '../../config/projects';

/**
 * Homepage portfolio cards stack as the visitor scrolls through the work.
 */
export default function HomeWorkPreview() {
  if (!portfolioProjects.length) return null;

  return (
    <section className="mirai-section hairline-top">
      <div className="mirai-container">
        <SectionHeading
          eyebrow="Our Work"
          title="Work that"
          accent="speaks."
          align="left"
        />

        <div className="home-work-stack" role="region" aria-label="Selected work">
          {portfolioProjects.map((project, index) => {
            const titleParts = project.title.split(' ');
            const titleFirst = titleParts[0];
            const titleSecond = titleParts.slice(1).join(' ');

            return (
              <article
                key={project.id}
                id={'home-work-' + project.id}
                aria-labelledby={'home-work-caption-' + project.id}
                className="home-work-stack__item"
                style={{ zIndex: index + 1 }}
              >
                <div className="home-work-stack__surface">
                  <div className="grid w-full gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
                    <div className="lg:col-span-7">
                      <Link
                        to="/work"
                        aria-label={'View ' + project.title + ' in all work'}
                        className="group relative mx-auto block aspect-[16/10] w-full max-w-[300px] overflow-hidden rounded-xl border border-white/15 bg-mirai-bg sm:max-w-[560px] lg:mx-0 lg:max-w-[640px]"
                      >
                        <img
                          src={project.image}
                          alt={project.alt}
                          loading={index === 0 ? 'eager' : 'lazy'}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent"
                        />
                        <span className="absolute left-5 top-5 font-mono text-sm text-white/85 sm:left-7 sm:top-7">
                          {project.index}
                        </span>
                        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white transition-colors group-hover:border-mirai-accent group-hover:text-mirai-accent sm:right-6 sm:top-6">
                          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="absolute inset-x-5 bottom-5 font-display text-3xl font-bold leading-[0.88] text-white sm:inset-x-7 sm:bottom-7 sm:text-5xl lg:text-6xl">
                          <span className="block">{titleFirst}</span>
                          {titleSecond && (
                            <span className="mt-1 block text-mirai-accent">{titleSecond}</span>
                          )}
                        </h3>
                      </Link>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="font-mono-label text-mirai-accent">{project.serviceType}</p>
                      <h2
                        id={'home-work-caption-' + project.id}
                        className="mt-4 font-display text-4xl font-semibold leading-tight text-mirai-text sm:text-5xl lg:text-6xl"
                      >
                        {project.caption}
                      </h2>
                      <p className="mt-5 max-w-xl text-lg leading-7 text-mirai-muted sm:text-xl">
                        Explore selected work from our {project.title.toLowerCase()} portfolio.
                      </p>
                      <Link
                        to={'/work/' + project.id}
                        className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-mirai-text px-6 py-3 text-sm font-semibold text-mirai-bg transition-colors hover:bg-mirai-accent hover:text-mirai-text"
                      >
                        <span>Explore {project.title}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
