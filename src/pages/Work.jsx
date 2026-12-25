import SeoHead from '../components/SeoHead';
import { portfolioProjects } from '../config/projects';
import { getCitySuffix } from '../config/siteConfig';
import WorkShowcase from '../sections/work/WorkShowcase';

export default function Work() {
  const citySuffix = getCitySuffix();

  return (
    <div className="bg-mirai-section-wash">
      <SeoHead
        path="/work"
        title={`Our Work | Mirai Creative, Branding & Advertising Portfolio${citySuffix}`}
        description="Explore Mirai's work across graphic designs, video edits, creative ads, creative carousels, logo designs, website designs, videography, and photography."
        keywords={[
          'graphic design portfolio',
          'video editing portfolio',
          'creative advertisements',
          'creative carousel design',
          'logo design showcase',
          'website design portfolio',
          'videography and photography',
        ]}
      />

      <WorkShowcase projects={portfolioProjects} />
    </div>
  );
}
