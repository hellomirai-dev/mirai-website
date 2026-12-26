import { applyRemoteSiteConfig } from './siteConfig';
import { applyRemoteServices } from './services';
import { applyRemoteClients } from './clients';
import { applyRemoteProjects } from './projects';

const cmsOrigin = (import.meta.env.VITE_CMS_API_URL || (import.meta.env.DEV ? 'http://localhost:8788' : '')).replace(/\/+$/, '');

export async function loadCmsContent() {
  if (!cmsOrigin) return false;
  try {
    const response = await fetch(`${cmsOrigin}/api/v1/public/content`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(1800),
    });
    if (!response.ok) return false;
    const content = await response.json();
    if (!content?.siteConfig || !Array.isArray(content.serviceCategories)) return false;
    applyRemoteSiteConfig(content.siteConfig);
    applyRemoteServices(content.serviceCategories);
    applyRemoteClients(content.clients, content.collaborationSectors);
    applyRemoteProjects(content.projects, content.workGalleryItems);
    return true;
  } catch {
    return false;
  }
}
