import { MetadataRoute } from 'next';
import { guidePages } from '@/lib/guidePages';
import { nearbyAttractions } from '@/lib/nearbyAttractions';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://aussichtspunkthallstatt.com';
  const locales = ['de', 'zh', 'en'];
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings'];
  const lastModified = new Date('2026-09-09');

  const buildAlternates = (route: string) => {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      languages[locale] = `${baseUrl}/${locale}${route}`;
    }
    languages['x-default'] = `${baseUrl}/de${route}`;
    return languages;
  };

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
        alternates: {
          languages: buildAlternates(route),
        },
      });
    }
    const guideRoutes = ['/guide', '/guide/salzkammergut-route-map', ...[...guidePages, ...nearbyAttractions].map((page) => `/guide/${page.slug}`)];
    for (const route of guideRoutes) {
      const languages: Record<string, string> = {};
      for (const l of locales) {
        languages[l] = `${baseUrl}/${l}${route}`;
      }
      languages['x-default'] = `${baseUrl}/en${route}`;
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(route === '/guide' || route === '/guide/salzkammergut-route-map' ? '2026-12-30' : nearbyAttractions.some((place) => route === `/guide/${place.slug}`) ? '2026-11-23' : '2026-11-11'),
        changeFrequency: 'monthly',
        priority: route === '/guide' ? 0.7 : 0.6,
        alternates: { languages },
      });
    }
  }

  return sitemap;
}
