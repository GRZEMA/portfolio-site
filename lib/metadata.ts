import { Metadata } from 'next'
import { absoluteUrl, siteConfig } from '@/lib/seo'
import { dictionaries } from '@/lib/dictionaries'
import {
	isLocale,
	localizePath,
	locales,
	ogLocales,
	defaultLocale,
	type Locale,
} from '@/lib/locale'

type MetaKey = keyof (typeof dictionaries)['en']['meta']

type PageSeoInput = {
	locale: Locale
	title: string
	description: string
	path?: string
	image?: string
	noIndex?: boolean
}

export const toLocale = (value: string): Locale =>
	isLocale(value) ? value : defaultLocale

/** Look up a meta.* string for a locale. */
export const metaText = (locale: Locale, key: MetaKey): string =>
	dictionaries[locale].meta[key]

export function languageAlternates(path = '/') {
	const languages: Record<string, string> = {}
	for (const code of locales) languages[code] = absoluteUrl(localizePath(code, path))
	// The unprefixed URL redirects by browser language.
	languages['x-default'] = absoluteUrl(path)
	return languages
}

export function createPageMetadata({
	locale,
	title,
	description,
	path = '/',
	image = siteConfig.ogImage,
	noIndex = false,
}: PageSeoInput): Metadata {
	const url = absoluteUrl(localizePath(locale, path))
	const imageUrl = absoluteUrl(image)

	return {
		title: { absolute: title },
		description,
		keywords: [...siteConfig.keywords[locale]],
		alternates: {
			canonical: url,
			languages: languageAlternates(path),
		},
		openGraph: {
			title,
			description,
			url,
			siteName: siteConfig.name,
			locale: ogLocales[locale],
			alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
			type: 'website',
			images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [imageUrl],
		},
		robots: noIndex
			? { index: false, follow: false }
			: {
					index: true,
					follow: true,
					googleBot: {
						index: true,
						follow: true,
						'max-image-preview': 'large',
						'max-snippet': -1,
						'max-video-preview': -1,
					},
			  },
	}
}
