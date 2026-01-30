import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://cowboyroofing.com';

    const routes = [
        '',
        '/roof-replacement-cost',
        '/pricing-estimator',
        '/best-roof-for-me',
        '/roof-health-check',
        '/schedule',
        '/our-process',
        '/warranty',
        '/financing',
        '/service-areas',
        '/contact',
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '' ? 1 : 0.8,
    }));
}
