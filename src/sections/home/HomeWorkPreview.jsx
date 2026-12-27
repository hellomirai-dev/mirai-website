import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { prefersReducedMotion } from '../../animations/scrollAnimations';
import SectionHeading from '../../components/SectionHeading';
import { portfolioProjects } from '../../config/projects';

/**
 * Featured portfolio slideshow with category-specific project copy.
 */
export default function HomeWorkPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeProject = portfolioProjects[activeIndex];

  useEffect(() => {
    if (isPaused || prefersReducedMotion() || portfolioProjects.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % portfolioProjects.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  if (!activeProject) return null;

  const titleParts = activeProject.title.split(' ');
  const titleFirst = titleParts[0];
  const titleSecond = titleParts.slice(1).join(' ');

  return (
    <section className="mirai-section hairline-top">
      <div className="mirai-container">
        <div>
          <SectionHeading
            eyebrow="Our Work"
            title="Work that"
            accent="speaks."
            align="left"
          />
        </div>

        <div
          role="region"
          aria-label="Featured work"
          aria-roledescription="carousel"
          className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
          }}
        >
          <div className="lg:col-span-7">
            <Link
              to="/work"
              aria-label="View all work"
              className="group relative mx-auto block aspect-[16/10] w-full max-w-[300px] overflow-hidden rounded-xl border border-white/15 bg-mirai-bg sm:max-w-[560px] lg:mx-0 lg:max-w-[640px]"
            >
              {portfolioProjects.map((project, index) => (
                <img
                  key={project.id}
                  src={project.image}
                  alt={project.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  aria-hidden={index !== activeIndex}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-editorial group-hover:scale-[1.03] ${
                    index === activeIndex ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-0'
                  }`}
                />
              ))}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent"
              />
              <span className="absolute left-5 top-5 font-mono text-sm text-white/85 sm:left-7 sm:top-7">
                {activeProject.index}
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

            <div className="mt-5 flex items-center justify-between">
              <div aria-hidden="true" className="flex items-center gap-2">
                {portfolioProjects.map((project, index) => (
                  <span
                    key={project.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'w-8 bg-mirai-accent'
                        : 'w-1.5 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono-label text-mirai-accent">{activeProject.serviceType}</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-mirai-text sm:text-5xl lg:text-6xl">
              {activeProject.caption}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-7 text-mirai-muted sm:text-xl">
              Explore selected work from our {activeProject.title.toLowerCase()} portfolio.
            </p>
            <Link
              to={`/work/${activeProject.id}`}
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-mirai-text px-6 py-3 text-sm font-semibold text-mirai-bg transition-colors hover:bg-mirai-accent hover:text-mirai-text"
            >
              <span>Explore {activeProject.title}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
