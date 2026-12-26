/**
 * Client Roster Configuration
 * ---------------------------------------------------------------------------
 * Populate `clientLogos` below with verified client partnerships only.
 * Example entry:
 * {
 *   id: 'client-slug',
 *   name: 'Client Name',
 *   sector: 'Retail / Hospitality / Tech',
 *   logo: '/assets/logos/client-logo.svg', // monochrome or light SVG/PNG
 *   url: 'https://client-website.com', // optional
 * }
 *
 * Never add fabricated client brands, partnerships, or testimonials here.
 */
export const clientLogos = [
  { id: 'bandvagon', name: 'Bandvagon', logo: '/assets/clients/bandvagon.webp' },
  { id: 'derron', name: 'Derron', logo: '/assets/clients/derron.webp' },
  { id: 'tradex', name: 'Tradex', logo: '/assets/clients/tradex.webp' },//change to tradex
  { id: 'wit', name: 'WIT Electric', logo: '/assets/clients/wit.webp' },
  { id: 'furbo', name: 'Furbo', logo: '/assets/clients/furbo.webp' },
  { id: 'band-shakti', name: 'Band Shakti', logo: '/assets/clients/band-shakti.webp' },
  { id: 're', name: 'RE', logo: '/assets/clients/re.webp' },
  { id: 'sd', name: 'SD', logo: '/assets/clients/sd.webp' },
  { id: 'tejas', name: 'Tejas', logo: '/assets/clients/tejas.webp' },
];

/**
 * Abstract capability sectors used when clientLogos is awaiting population
 */
export const collaborationSectors = [
  'Consumer & D2C Brands',
  'Hospitality & Culinary',
  'Architecture & Real Estate',
  'Technology & SaaS',
  'Fashion & Lifestyle',
  'Healthcare & Wellness',
];

export const placeholderRosterSlots = 12;

export function applyRemoteClients(nextClients, nextSectors) {
  if (Array.isArray(nextClients)) clientLogos.splice(0, clientLogos.length, ...nextClients);
  if (Array.isArray(nextSectors)) collaborationSectors.splice(0, collaborationSectors.length, ...nextSectors);
}
