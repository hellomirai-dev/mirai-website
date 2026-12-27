import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Box,
  Camera,
  Code2,
  Layers,
  Play,
  TrendingUp,
} from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import { serviceCategories } from '../../config/services';

const CATEGORY_ICONS = {
  'digital-marketing': TrendingUp,
  'social-media-marketing': Layers,
  branding: Box,
  'creative-advertising': Play,
  'photography-videography': Camera,
  'website-design-development': Code2,
};

/**
 * Homepage services shown as tall, sequential panels with a scroll-aware index.
 */
export default function HomeServicesStrip() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const panels = Array.from(section.querySelectorAll('[data-home-service-panel]'));
    let frameId = 0;

    const updateActivePanel = () => {
      frameId = 0;
      const activationLine = window.innerHeight * 0.5;
      const nextIndex = panels.findIndex((panel) => {
        const rect = panel.getBoundingClientRect();
        return rect.top <= activationLine && rect.bottom > activationLine;
      });

      if (nextIndex >= 0) {
        setActiveIndex((currentIndex) => (
          currentIndex === nextIndex ? currentIndex : nextIndex
        ));
      }
    };

    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateActivePanel);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home-services"
      className="bg-mirai-section-wash mirai-section hairline-top relative"
      aria-label="Homepage services"
    >
      <div className="mirai-container">
        <SectionHeading
          eyebrow="Services"
          title="What we do"
          accent="best."
        />

        <div className="home-services-layout">
          <aside className="home-services-index" aria-label="Service categories">
            <p className="home-services-index__label font-mono-label text-mirai-muted">
              Service index
            </p>
            <nav className="home-services-index__nav" aria-label="Jump to a service">
              {serviceCategories.map((category, idx) => (
                <a
                  key={category.id}
                  href={'#home-service-' + category.id}
                  onFocus={() => setActiveIndex(idx)}
                  aria-current={idx === activeIndex ? 'step' : undefined}
                  className="home-services-index__link"
                >
                  <span className="home-services-index__code">{category.code}</span>
                  <span className="home-services-index__title">{category.title}</span>
                </a>
              ))}
            </nav>
            <p className="home-services-index__count font-mono-label text-mirai-subtle">
              <span>{activeCategoryCode(activeIndex)}</span>
              <span aria-hidden="true"> / </span>
              <span>{String(serviceCategories.length).padStart(2, '0')}</span>
            </p>
          </aside>

          <div className="home-services-panels">
            {serviceCategories.map((category, idx) => {
              const IconComponent = CATEGORY_ICONS[category.id] || Box;
              const isActive = idx === activeIndex;
              return (
                <article
                  key={category.id}
                  id={'home-service-' + category.id}
                  data-home-service-panel
                  data-active={isActive ? 'true' : 'false'}
                  className="home-service-panel"
                  aria-labelledby={'home-service-title-' + category.id}
                >
                  <div className="home-service-panel__inner">
                    <div className="home-service-panel__number" aria-hidden="true">
                      <span>{category.code}</span>
                      <IconComponent className="home-service-panel__icon" strokeWidth={1.25} />
                    </div>

                    <div className="home-service-panel__body">
                      <div className="home-service-panel__eyebrow font-mono-label text-mirai-accent">
                        <span>{category.letter} / {category.code}</span>
                        <span>{category.services.length} services</span>
                      </div>
                      <h3
                        id={'home-service-title-' + category.id}
                        className="home-service-title text-mirai-text"
                      >
                        {category.title}
                      </h3>
                      <p className="home-service-headline text-mirai-accent">
                        {category.headline}
                      </p>
                      <p className="home-service-description prose-lead">
                        {category.description}
                      </p>

                      <ul className="home-service-offerings" aria-label={category.title + ' offerings'}>
                        {category.services.map((service) => (
                          <li key={service} className="home-service-offering">
                            {service}
                          </li>
                        ))}
                      </ul>

                      <Link
                        to={'/services#' + category.id}
                        className="home-service-link link-editorial font-mono-label text-mirai-text"
                      >
                        <span>Explore {category.title}</span>
                        <ArrowUpRight className="h-4 w-4 text-mirai-accent" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            to="/services"
            className="link-editorial font-mono-label text-mirai-muted hover:text-mirai-text"
          >
            <span>All services</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-mirai-accent" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function activeCategoryCode(index) {
  return serviceCategories[index]?.code || serviceCategories[0]?.code || '01';
}





