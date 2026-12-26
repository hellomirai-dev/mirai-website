/**
 * Portfolio Showcase Configuration
 * ---------------------------------------------------------------------------
 * Replace placeholder showcase boxes with verified Mirai client work.
 * Never fabricate client names, collaborations, or campaign results.
 */
export const portfolioProjects = [
  {
    id: 'graphic-designs',
    index: '01',
    title: 'Graphic Designs',
    category: 'Graphic Designs',
    serviceType: 'Graphic Design',
    caption: 'Distinctive graphic visuals built for brands and campaigns.',
    image: '/assets/works/graphic-designs/gd1.webp',
    alt: 'Graphic design work showcase',
    isPlaceholder: true,
  },
  {
    id: 'video-edits',
    index: '02',
    title: 'Video Edits',
    category: 'Video Edits',
    serviceType: 'Video Editing',
    caption: 'Sharp, polished edits designed for engagement and storytelling.',
    image: '/assets/images/work-production.jpg',
    alt: 'Video editing showcase',
    isPlaceholder: true,
  },
  {
    id: 'creative-ads',
    index: '03',
    title: 'Creative Ads',
    category: 'Creative Ads',
    serviceType: 'Creative Advertising',
    caption: 'Concept-led campaigns built to capture attention and convert.',
    image: '/assets/images/work-advertising.jpg',
    alt: 'Conceptual creative advertising showcase',
    isPlaceholder: true,
  },
  {
    id: 'logo-designs',
    index: '04',
    title: 'Logo Designs',
    category: 'Logo Designs',
    serviceType: 'Logo Design',
    caption: 'Memorable marks and wordmarks crafted for lasting recognition.',
    image: '/assets/works/logo-designs/mirai.webp',
    alt: 'Logo design work showcase',
    isPlaceholder: true,
  },
  {
    id: 'website-designs',
    index: '05',
    title: 'Website Designs',
    category: 'Website Designs',
    serviceType: 'Website Designing & Development',
    caption: 'Editorial, responsive websites designed for clarity and performance.',
    image: '/assets/images/work-digital.jpg',
    alt: 'Conceptual website design showcase',
    isPlaceholder: true,
  },
  {
    id: 'videography-photography',
    index: '06',
    title: 'Videography and Photography',
    category: 'Videography and Photography',
    serviceType: 'Commercial Production',
    caption: 'Art-directed video and photography for brands, products, and campaigns.',
    image: '/assets/works/photography/1.webp',
    alt: 'Videography and photography work showcase',
    isPlaceholder: true,
  },
  {
    id: 'creative-carousels',
    index: '07',
    title: 'Creative Carousels',
    category: 'Creative Carousels',
    serviceType: 'Social Media Carousel Design',
    caption: 'Scroll-stopping carousel stories designed for social engagement.',
    image: '/assets/works/carousels/carousel1/1-happy-national-dietetics-day-1080.webp',
    alt: 'Creative carousel work showcase',
    isPlaceholder: true,
  },
];

export const workGalleryItems = {
  'graphic-designs': Array.from({ length: 15 }, (_, index) => {
    const number = index + 1;
    return {
      id: `gd-${number}`,
      src: `/assets/works/graphic-designs/gd${number}.webp`,
      alt: `Graphic design work ${number}`,
      layout: number % 5 === 0 ? 'wide' : number % 3 === 0 ? 'square' : 'portrait',
    };
  }),
  'video-edits': [
    { id: 've-01', title: 'GEM Event', type: 'video', thumbnail: '/assets/images/work-production.jpg', link: 'https://www.behance.net/gallery/191874659/GEM-Event-video', alt: 'GEM Event video', layout: 'wide' },
    { id: 've-02', title: 'Tejas After Video', type: 'video', format: 'reel', thumbnail: '/assets/images/work-production.jpg', link: 'https://www.instagram.com/reel/C2mv7JSxWgW/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==', alt: 'Tejas After Video', layout: 'portrait' },
    { id: 've-03', title: 'Alumni Relations - GITAM', type: 'video', thumbnail: '/assets/images/work-production.jpg', link: 'https://www.behance.net/gallery/204996711/Alumni-Relations-at-GITAM', alt: 'Alumni Relations at GITAM video', layout: 'wide' },
    { id: 've-04', title: 'Band Shakthi', type: 'video', thumbnail: '/assets/images/work-production.jpg', link: 'https://www.instagram.com/p/DeO4qb4htxo/', alt: 'Band Shakthi video', layout: 'portrait' },
    { id: 've-05', title: 'Band Shakthi Creative', type: 'video', thumbnail: '/assets/images/work-production.jpg', link: 'https://www.instagram.com/p/DeA7R0OSokG/', alt: 'Band Shakthi Creative video', layout: 'portrait' },
    { id: 've-06', title: 'Band Shakthi Reel', type: 'video', format: 'reel', thumbnail: '/assets/images/work-production.jpg', link: 'https://www.instagram.com/p/DcdGpVeTEz2/', alt: 'Band Shakthi Reel', layout: 'wide' },
  ],
  'creative-ads': [
    { id: 'ca-01', title: 'FURBO CHEMICALS × TIGER SHROFF', type: 'video', youtubeUrl: 'https://www.youtube.com/watch?v=2Bzgll670ZA', link: 'https://www.youtube.com/watch?v=2Bzgll670ZA', alt: 'Furbo Chemicals and Tiger Shroff creative ad', layout: 'wide' },
    { id: 'ca-02', title: 'WIT ELECTRIC × ZOYA AFROZ', type: 'video', youtubeUrl: 'https://www.youtube.com/watch?v=7zLKDgvCRCY', link: 'https://www.youtube.com/watch?v=7zLKDgvCRCY', alt: 'WIT Electric and Zoya Afroz creative ad', layout: 'portrait' },
    { id: 'ca-03', title: 'FLAIS GRANITO × URVASHI RAUTELA', type: 'video', youtubeUrl: 'https://www.youtube.com/watch?v=mnw0uY6eNUU', link: 'https://www.youtube.com/watch?v=mnw0uY6eNUU', alt: 'Flais Granito creative ad with Urvashi Rautela', layout: 'wide' },
    { id: 'ca-04', title: 'FLAIS GRANITO × URVASHI RAUTELA', type: 'video', youtubeUrl: 'https://www.youtube.com/watch?v=jpS0cioUiTA', link: 'https://www.youtube.com/watch?v=jpS0cioUiTA', alt: 'Flais Granito creative ad', layout: 'portrait' },
    { id: 'ca-05', title: 'MOONTOWN MINI THEATER - 01', type: 'video', youtubeUrl: 'https://www.youtube.com/watch?v=DfZbB9LxkSE', link: 'https://www.youtube.com/watch?v=DfZbB9LxkSE', alt: 'Moontown Mini Theater creative ad 01', layout: 'wide' },
    { id: 'ca-06', title: 'MOONTOWN MINI THEATER - 02', type: 'video', youtubeUrl: 'https://www.youtube.com/watch?v=WW6VkMqkPh0', link: 'https://www.youtube.com/watch?v=WW6VkMqkPh0', alt: 'Moontown Mini Theater creative ad 02', layout: 'portrait' },
    { id: 'ca-07', title: 'WIT ELECTRIC × ZOYA AFROZ', type: 'video', youtubeUrl: 'https://www.youtube.com/watch?v=NGibpMPIJWg', link: 'https://www.youtube.com/watch?v=NGibpMPIJWg', alt: 'WIT Electric and Zoya Afroz campaign video', layout: 'wide' },
    { id: 'ca-08', title: 'HARMONY HARI KESH × URVASHI RAUTELA', type: 'video', youtubeUrl: 'https://www.youtube.com/watch?v=RALihWGklm0', link: 'https://www.youtube.com/watch?v=RALihWGklm0', alt: 'Harmony Hari Kesh creative ad', layout: 'portrait' },
    { id: 'ca-09', title: 'AU- Be Everyone', type: 'video', thumbnail: '/assets/images/work-advertising.jpg', link: 'https://drive.google.com/file/d/1LZZC8rCQLtMw8gZSGq_8mD2Wyl8KWO16/view', alt: 'AU Be Everyone creative ad', layout: 'wide' },
  ],
  'logo-designs': [
    { id: 'ld-01', src: '/assets/works/logo-designs/band-shakthi-logo.webp', alt: 'Band Shakthi logo', layout: 'square' },
    { id: 'ld-02', src: '/assets/works/logo-designs/hyd-insider.webp', alt: 'Hyd Insider logo', layout: 'portrait' },
    { id: 'ld-03', src: '/assets/works/logo-designs/mirai.webp', alt: 'Mirai logo', layout: 'square' },
    { id: 'ld-04', src: '/assets/works/logo-designs/tejas-logo-1.webp', alt: 'Tejas logo first version', layout: 'portrait' },
    { id: 'ld-05', src: '/assets/works/logo-designs/tejas-logo-2.webp', alt: 'Tejas logo second version', layout: 'square' },
  ],
  'website-designs': [],
  'videography-photography': [
    { id: 'vp-01', src: '/assets/works/photography/1.webp', alt: 'Photography work', layout: 'wide' },
    { id: 'vp-02', src: '/assets/works/photography/2.webp', alt: 'Photography work', layout: 'portrait' },
    { id: 'vp-03', src: '/assets/works/photography/3.webp', alt: 'Photography work', layout: 'square' },
  ],
  'creative-carousels': [
    { id: 'cc-01', title: 'National Dietetics Day', src: '/assets/works/carousels/carousel1/1-happy-national-dietetics-day-1080.webp', alt: 'National Dietetics Day carousel', slides: Array.from({ length: 6 }, (_, i) => `/assets/works/carousels/carousel1/${['1','6','11','16','21','26'][i]}-happy-national-dietetics-day-1080.webp`) },
    { id: 'cc-02', title: 'Creative Carousel 02', src: '/assets/works/carousels/carousel2/83880f191646439.65cf00794315f.webp', alt: 'Creative carousel 02', slides: [
      '/assets/works/carousels/carousel2/83880f191646439.65cf00794315f.webp',
      '/assets/works/carousels/carousel2/83880f191646439.65cf00794315f2.webp',
      '/assets/works/carousels/carousel2/83880f191646439.65cf00794315f3.webp',
      '/assets/works/carousels/carousel2/83880f191646439.65cf00794315f4.webp',
      '/assets/works/carousels/carousel2/83880f191646439.65cf00794315f5.webp',
      '/assets/works/carousels/carousel2/83880f191646439.65cf00794315f6.webp',
      '/assets/works/carousels/carousel2/573459191646439.65cf007945edf5.webp',
    ] },
    { id: 'cc-03', title: 'Creative Carousel 03', src: '/assets/works/carousels/carousel3/1front.webp', alt: 'Creative carousel 03', slides: Array.from({ length: 8 }, (_, i) => `/assets/works/carousels/carousel3/${['1front','18','19','20','21','22','23','24'][i]}.webp`) },
    { id: 'cc-04', title: 'Creative Carousel 04', src: '/assets/works/carousels/carousel4/1.webp', alt: 'Creative carousel 04', slides: Array.from({ length: 6 }, (_, i) => `/assets/works/carousels/carousel4/${i + 1}.webp`) },
  ],
};

export function applyRemoteProjects(nextProjects, nextGallery) {
  if (Array.isArray(nextProjects)) portfolioProjects.splice(0, portfolioProjects.length, ...nextProjects);
  if (!nextGallery || typeof nextGallery !== 'object' || Array.isArray(nextGallery)) return;
  for (const key of Object.keys(workGalleryItems)) delete workGalleryItems[key];
  Object.assign(workGalleryItems, nextGallery);
}
