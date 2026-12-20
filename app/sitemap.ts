import { MetadataRoute } from 'next'
import { absoluteUrl, routes } from '@/lib/seo'
import { localizePath, locales } from '@/lib/locale'

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date()

	return routes.flatMap((route) =>
		locales.map((locale) => ({
			url: absoluteUrl(localizePath(locale, route.path)),
			lastModified,
			changeFrequency: route.changeFrequency,
			priority: locale === 'pl' ? route.priority : Math.max(route.priority - 0.1, 0.1),
		}))
	)
}
