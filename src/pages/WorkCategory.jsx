import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { portfolioProjects, workGalleryItems } from '../config/projects';

function GalleryImage({ src, alt, className = '', onSlowLoad = false }) {
  const slowTimerRef = useRef(null);
  const loadingStartedRef = useRef(false);

  useEffect(() => {
    if (!onSlowLoad || !src) return undefined;

    slowTimerRef.current = window.setTimeout(() => {
      loadingStartedRef.current = true;
      window.dispatchEvent(new CustomEvent('mirai:image-loading'));
    }, 400);

    return () => {
      if (slowTimerRef.current) window.clearTimeout(slowTimerRef.current);
    };
  }, [src, onSlowLoad]);

  const handleDone = () => {
    if (slowTimerRef.current) window.clearTimeout(slowTimerRef.current);
    if (loadingStartedRef.current) {
      loadingStartedRef.current = false;
      window.dispatchEvent(new CustomEvent('mirai:image-ready'));
    }
  };

  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={handleDone}
      onError={handleDone}
      className={className}
    />
  );
}

function getYouTubeThumbnail(url) {
  if (!url) return '';

  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^?&/]+)/);
  return match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : '';
}

export default function WorkCategory() {
  const { categoryId } = useParams();
  const carouselRef = useRef(null);
  const [activeCarousel, setActiveCarousel] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const project = portfolioProjects.find((item) => item.id === categoryId);

  if (!project) return <Navigate to="/work" replace />;

  const items = workGalleryItems[categoryId] || [];
  const isCarousel = categoryId === 'creative-carousels';
  const videoItems = categoryId === 'video-edits' ? items.filter((item) => item.format !== 'reel') : items;
  const reelItems = categoryId === 'video-edits' ? items.filter((item) => item.format === 'reel') : [];

  const scrollCarousel = (direction) => {
    carouselRef.current?.scrollBy({
      left: direction * 420,
      behavior: 'smooth',
    });
  };

  const openCarousel = (item) => {
    setActiveCarousel(item);
    setActiveSlide(0);
  };

  const closeCarousel = () => {
    setActiveCarousel(null);
    setActiveSlide(0);
  };

  const showSlide = (direction) => {
    if (!activeCarousel?.slides?.length) return;
    setActiveSlide((current) => (
      (current + direction + activeCarousel.slides.length) % activeCarousel.slides.length
    ));
  };

  useEffect(() => {
    if (!activeCarousel) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeCarousel();
      if (event.key === 'ArrowLeft') showSlide(-1);
      if (event.key === 'ArrowRight') showSlide(1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCarousel, activeSlide]);

  return (
    <div className="bg-mirai-section-wash min-h-screen">
      <SeoHead
        path={`/work/${categoryId}`}
        title={`${project.title} | Mirai Work`}
        description={`Explore Mirai ${project.title.toLowerCase()} work and creative projects.`}
        keywords={[project.title, 'Mirai creative work', 'creative portfolio']}
      />

      <section className="pt-28 sm:pt-32 pb-20">
        <div className="mirai-container">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-mirai-muted hover:text-mirai-accent transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Work
          </Link>

          <div className="mt-8 flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-label text-mirai-accent">Our Work / {project.index}</p>
              <h1 className="heading-section mt-3 text-mirai-text">{project.title}</h1>
            </div>
            <p className="max-w-md text-sm leading-7 text-mirai-muted">{project.caption}</p>
          </div>

          {items.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-white/10 bg-mirai-card-dark px-6 py-16 text-center">
              <p className="font-mono text-xs uppercase tracking-wider text-mirai-accent">Gallery Coming Soon</p>
              <p className="mt-3 text-sm text-mirai-muted">Projects for this category will appear here.</p>
            </div>
          ) : isCarousel ? (
            <div className="mt-12">
              <div className="mb-5 flex justify-end gap-2">
                <button type="button" onClick={() => scrollCarousel(-1)} className="work-carousel-button" aria-label="Previous carousel projects">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => scrollCarousel(1)} className="work-carousel-button" aria-label="Next carousel projects">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div ref={carouselRef} className="work-carousel-rail" aria-label={`${project.title} gallery`}>
                {items.map((item) => (
                  <article key={item.id} className="work-carousel-card">
                    <button type="button" onClick={() => openCarousel(item)} className="relative block aspect-[4/5] w-full overflow-hidden rounded-lg border border-white/10 bg-mirai-bg text-left" aria-label={`Open ${item.title} carousel`}>
                      <GalleryImage src={item.thumbnail || item.src} alt={item.alt} onSlowLoad className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]" />
                      {item.slides?.length > 0 && (
                        <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-mirai-bg/85 px-3 py-1 font-mono text-[10px] uppercase text-mirai-text backdrop-blur-sm">
                          {item.slides.length} slides
                        </span>
                      )}
                    </button>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <button type="button" onClick={() => openCarousel(item)} className="text-left font-display text-lg font-semibold text-mirai-text hover:text-mirai-accent">
                        {item.title}
                      </button>
                      {item.link && (
                        <a href={item.link} target="_blank" rel="noreferrer" aria-label={`Open ${item.title}`} className="text-mirai-muted hover:text-mirai-accent">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div
              className={categoryId === 'graphic-designs'
                ? 'work-masonry mt-12'
                : categoryId === 'logo-designs'
                  ? 'mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
                  : categoryId === 'website-designs'
                    ? 'mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
                  : categoryId === 'video-edits' || categoryId === 'creative-ads'
                  ? 'mt-12 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3'
                  : 'work-mosaic mt-12'}
              aria-label={`${project.title} gallery`}
            >
              {(categoryId === 'video-edits' ? videoItems : items).map((item) => {
                const thumbnail = item.type === 'video'
                  ? item.thumbnail || getYouTubeThumbnail(item.youtubeUrl)
                  : item.thumbnail || item.src;

                const media = item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer" className="group relative block h-full w-full" aria-label={`Open ${item.title}`}>
                    <GalleryImage src={thumbnail} alt={item.alt} onSlowLoad className={`h-full w-full ${categoryId === 'graphic-designs' ? 'object-contain' : 'object-cover'} transition-transform duration-700 ease-editorial group-hover:scale-[1.035]`} />
                    {item.type === 'video' && (
                      <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-mirai-bg/75 text-mirai-text backdrop-blur-sm">
                        <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                    )}
                    <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-mirai-bg/80 text-mirai-text opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                ) : (
                  <div className="relative h-full w-full">
                    <GalleryImage src={thumbnail} alt={item.alt} onSlowLoad className={`w-full ${categoryId === 'graphic-designs' ? 'h-auto object-contain' : categoryId === 'logo-designs' ? 'h-full object-contain' : 'h-full object-cover'}`} />
                  </div>
                );

                return (
                  <article
                    key={item.id}
                    className={categoryId === 'graphic-designs'
                      ? 'work-masonry-item mb-5 break-inside-avoid'
                      : categoryId === 'logo-designs'
                        ? 'w-full'
                        : categoryId === 'website-designs'
                          ? 'w-full max-w-[560px]'
                        : categoryId === 'video-edits' || categoryId === 'creative-ads'
                        ? 'mx-auto w-full max-w-[420px]'
                        : `work-mosaic-item work-mosaic-${item.layout || 'portrait'}`}
                  >
                    <div className={categoryId === 'graphic-designs'
                      ? 'overflow-hidden rounded-lg border border-white/10 bg-mirai-bg'
                      : categoryId === 'logo-designs'
                        ? 'aspect-square w-full overflow-hidden rounded-lg border border-white/10 bg-mirai-bg p-6'
                        : categoryId === 'website-designs'
                          ? 'aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-mirai-bg'
                        : categoryId === 'video-edits' || categoryId === 'creative-ads'
                        ? item.format === 'reel'
                          ? 'mx-auto aspect-[9/16] w-full max-w-[236px] overflow-hidden rounded-lg border border-white/10 bg-mirai-bg'
                          : 'aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-mirai-bg'
                        : 'h-full overflow-hidden rounded-lg border border-white/10 bg-mirai-bg'}>{media}</div>
                    {item.title && (
                      <h2 className="mt-3 flex min-h-12 items-start border-t border-white/10 pt-3 font-display text-base font-semibold leading-snug text-mirai-text sm:text-lg">
                        {categoryId === 'website-designs' && item.link ? (
                          <a href={item.link} target="_blank" rel="noreferrer" className="hover:text-mirai-accent">
                            {item.title}
                          </a>
                        ) : item.title}
                      </h2>
                    )}
                  </article>
                );
              })}

              {categoryId === 'video-edits' && reelItems.length > 0 && (
                <>
                  <div className="col-span-full mt-10 border-t border-white/10 pt-8">
                    <p className="font-mono-label text-mirai-accent">Reels</p>
                  </div>
                  {reelItems.map((item) => {
                    const thumbnail = item.thumbnail || item.src;
                    return (
                      <article key={item.id} className="mx-auto w-full max-w-[420px]">
                        <div className="mx-auto aspect-[9/16] w-full max-w-[236px] overflow-hidden rounded-lg border border-white/10 bg-mirai-bg">
                          <a href={item.link} target="_blank" rel="noreferrer" className="group relative block h-full w-full" aria-label={`Open ${item.title}`}>
                            <GalleryImage src={thumbnail} alt={item.alt} onSlowLoad className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.035]" />
                            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-mirai-bg/75 text-mirai-text backdrop-blur-sm">
                              <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                            </span>
                            <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-mirai-bg/80 text-mirai-text opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </a>
                        </div>
                        <h2 className="mt-3 flex min-h-12 items-start border-t border-white/10 pt-3 font-display text-base font-semibold leading-snug text-mirai-text sm:text-lg">
                          {item.title}
                        </h2>
                      </article>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {activeCarousel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCarousel.title} carousel viewer`}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-mirai-bg/95 p-4 backdrop-blur-xl sm:p-8"
          onClick={closeCarousel}
        >
          <div className="relative flex h-[92vh] w-full max-w-5xl flex-col items-center justify-center" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={closeCarousel} className="absolute right-0 top-0 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-mirai-bg text-mirai-text hover:border-mirai-accent" aria-label="Close carousel viewer">
              <span className="text-xl leading-none" aria-hidden="true">×</span>
            </button>

            <div className="relative flex h-full w-full items-center justify-center px-12 sm:px-16">
              <button type="button" onClick={() => showSlide(-1)} className="work-carousel-button absolute left-0 z-10" aria-label="Previous slide">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <GalleryImage
                src={activeCarousel.slides[activeSlide]}
                alt={`${activeCarousel.title} slide ${activeSlide + 1}`}
                className="max-h-[82vh] max-w-full object-contain"
              />

              <button type="button" onClick={() => showSlide(1)} className="work-carousel-button absolute right-0 z-10" aria-label="Next slide">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-mirai-bg/80 px-4 py-2 font-mono text-xs text-mirai-text backdrop-blur-md">
              {activeSlide + 1} / {activeCarousel.slides.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
