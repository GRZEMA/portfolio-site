import type { Locale } from '@/lib/locale'

export const siteConfig = {
	name: 'Dawid Krzemiński',
	url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dawidkrzeminski.com',
	ogImage: '/assets/projects/spendbeacon.png',
	email: 'dawidkrzmnsk@gmail.com',
	linkedin: 'https://www.linkedin.com/in/dawid-krzeminski/',
	github: 'https://github.com/GRZEMA',
	keywords: {
		pl: [
			'wdrożenia AI',
			'wdrożenie AI w firmie',
			'automatyzacja AI dla firm',
			'automatyzacja procesów',
			'AI dla małych firm',
			'asystent AI dla firmy',
			'automatyczne odpowiedzi na maile',
			'chatbot dla firmy',
			'MVP',
			'aplikacje webowe',
			'Dawid Krzemiński',
			'Lekcjo',
			'SpendBeacon',
			'Poznań',
		],
		en: [
			'AI implementation',
			'AI automation for small business',
			'business process automation',
			'AI assistant for business',
			'email automation',
			'MVP development',
			'Full-stack Developer',
			'Next.js',
			'Dawid Krzemiński',
			'Lekcjo',
			'SpendBeacon',
			'Poznań',
			'Poland',
		],
	} satisfies Record<Locale, string[]>,
} as const

export const absoluteUrl = (path = '/') => {
	const base = siteConfig.url.replace(/\/$/, '')
	const normalized = path.startsWith('/') ? path : `/${path}`
	return `${base}${normalized === '/' ? '' : normalized}` || base
}

/** Public, indexable pages (without the locale prefix). */
export const routes = [
	{ path: '/', changeFrequency: 'weekly' as const, priority: 1 },
	{ path: '/services', changeFrequency: 'monthly' as const, priority: 0.9 },
	{ path: '/portfolio', changeFrequency: 'monthly' as const, priority: 0.8 },
	{ path: '/contact', changeFrequency: 'monthly' as const, priority: 0.7 },
	{ path: '/appointments', changeFrequency: 'monthly' as const, priority: 0.6 },
] as const
