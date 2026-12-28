import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { getCitySuffix } from '../config/siteConfig';

const reasons = [
  {
    number: '01',
    title: 'Strategy before decoration',
    description: 'We start with your audience, positioning, and goals, then turn that thinking into a clear creative direction.',
  },
  {
    number: '02',
    title: 'Connected disciplines',
    description: 'Brand identity, content, digital marketing, and web design work together instead of competing for attention.',
  },
  {
    number: '03',
    title: 'Made for real channels',
    description: 'We shape each idea for where it will live, from social feeds and campaigns to websites and everyday brand touchpoints.',
  },
  {
    number: '04',
    title: 'Built to stay coherent',
    description: 'A consistent voice and visual system help your brand feel recognizable as it grows across formats and platforms.',
  },
];

export default function About() {
  const citySuffix = getCitySuffix();

  return (
    <div className="bg-mirai-section-wash">
      <SeoHead
        path="/about"
        title={`About Mirai | Creative, Branding & Digital Agency${citySuffix}`}
        description={`Meet Mirai, a creative agency bringing brand strategy, design, content, digital marketing, and web together${citySuffix}.`}
        keywords={['about Mirai', 'creative agency', 'branding agency', 'digital marketing agency']}
      />

      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="mirai-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono-label mb-5 flex items-center gap-2.5 text-mirai-muted">
              <span className="font-medium text-mirai-accent" aria-hidden="true">/</span>
              <span>About Mirai</span>
            </p>
            <h1 className="font-display max-w-[13ch] text-5xl font-semibold leading-[0.98] text-mirai-text sm:text-6xl lg:text-7xl">
              Creative with <span className="text-mirai-accent">a reason.</span>
            </h1>
            <p className="prose-lead mt-7 max-w-2xl">
              Mirai brings brand thinking, design, content, and digital execution together to help businesses communicate with clarity and character.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-mirai-muted sm:text-lg">
              From the first idea to the final touchpoint, we build work that feels unmistakably yours and makes sense for the people you want to reach.
            </p>
            <Link
              to="/work"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-mirai-text px-6 py-3 text-sm font-semibold text-mirai-bg transition-colors hover:bg-mirai-accent hover:text-mirai-text"
            >
              <span>Explore our work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-mirai-accent/25 bg-mirai-surface">
              <img
                src="/assets/images/work-branding.jpg"
                alt="Mirai brand identity and creative direction artwork"
                className="h-full w-full object-cover"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
              <p className="absolute bottom-5 left-5 font-mono-label text-white/85 sm:bottom-7 sm:left-7">
                Brand thinking / Digital craft
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 py-16 sm:py-20">
        <div className="mirai-container grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono-label text-mirai-accent">What we believe</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-mirai-text sm:text-4xl">
              Good creative has a job to do.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-mirai-muted sm:text-lg lg:col-span-7 lg:col-start-6">
            <p>
              A brand is more than a mark or a campaign. It is the impression people carry from every interaction with your business.
            </p>
            <p>
              We bring strategy and creative execution into the same conversation, so the story, visuals, and digital experience all move in the same direction.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mirai-container">
          <div className="max-w-2xl">
            <p className="font-mono-label text-mirai-accent">Why choose Mirai</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-mirai-text sm:text-5xl">
              One clear direction. Every touchpoint.
            </h2>
          </div>

          <div className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {reasons.map((reason) => (
              <article key={reason.number} className="border-t border-white/15 py-5 sm:py-6">
                <p className="font-mono text-xs text-mirai-accent">{reason.number}</p>
                <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-mirai-text sm:text-2xl">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-mirai-muted sm:text-base">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mirai-container">
          <div className="bg-mirai-banner-glow flex flex-col gap-6 rounded-xl border border-mirai-accent/40 p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono-label text-mirai-accent">Have a good one in mind?</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-mirai-text sm:text-4xl">
                Let&apos;s make it mean something.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-mirai-text px-6 py-3 text-sm font-semibold text-mirai-bg transition-colors hover:bg-mirai-accent hover:text-mirai-text"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}