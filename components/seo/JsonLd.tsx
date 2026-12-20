import { absoluteUrl, siteConfig } from '@/lib/seo'
import { dictionaries } from '@/lib/dictionaries'
import { localizePath, type Locale } from '@/lib/locale'

const Script = ({ data }: { data: object }) => (
	<script
		type='application/ld+json'
		dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
	/>
)

export function JsonLd({ locale }: { locale: Locale }) {
	const meta = dictionaries[locale].meta

	const person = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': `${siteConfig.url}/#person`,
		name: siteConfig.name,
		url: siteConfig.url,
		image: absoluteUrl('/assets/image-of-me.webp'),
		email: siteConfig.email,
		jobTitle: meta.jobTitle,
		worksFor: { '@type': 'Organization', name: 'Awumba' },
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Poznań',
			addressCountry: 'PL',
		},
		sameAs: [siteConfig.linkedin, siteConfig.github],
		knowsAbout: [
			locale === 'pl' ? 'Wdrożenia AI' : 'AI implementation',
			locale === 'pl' ? 'Automatyzacja procesów' : 'Process automation',
			'React',
			'Next.js',
			'TypeScript',
			'.NET',
			'FastAPI',
			'PostgreSQL',
			'SaaS',
		],
	}

	const website = {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: siteConfig.name,
		url: absoluteUrl(localizePath(locale, '/')),
		description: meta.homeDescription,
		inLanguage: locale,
		author: { '@id': `${siteConfig.url}/#person` },
	}

	const portfolio = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: dictionaries[locale].home.workTitle,
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				item: {
					'@type': 'SoftwareApplication',
					name: 'Lekcjo',
					url: 'https://www.lekcjo.com/',
					applicationCategory: 'EducationalApplication',
					description: dictionaries[locale].portfolio.projects.lekcjo.tagline,
				},
			},
			{
				'@type': 'ListItem',
				position: 2,
				item: {
					'@type': 'SoftwareApplication',
					name: 'SpendBeacon',
					url: 'https://spendbeacon.app/',
					applicationCategory: 'FinanceApplication',
					description: dictionaries[locale].portfolio.projects.spendbeacon.tagline,
				},
			},
		],
	}

	return (
		<>
			<Script data={person} />
			<Script data={website} />
			<Script data={portfolio} />
		</>
	)
}

/** Structured data for the AI implementation offer (services page). */
export function ServicesJsonLd({ locale }: { locale: Locale }) {
	const services = dictionaries[locale].services
	const data = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: dictionaries[locale].meta.servicesTitle,
		serviceType: locale === 'pl' ? 'Wdrożenia AI i automatyzacja procesów' : 'AI implementation and process automation',
		description: dictionaries[locale].meta.servicesDescription,
		url: absoluteUrl(localizePath(locale, '/services')),
		provider: { '@id': `${siteConfig.url}/#person` },
		areaServed: { '@type': 'Country', name: 'Poland' },
		audience: { '@type': 'BusinessAudience', name: services.audience },
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: services.offerTitle,
			itemListElement: services.offers.map((offer) => ({
				'@type': 'Offer',
				itemOffered: { '@type': 'Service', name: offer.title, description: offer.benefit },
			})),
		},
	}
	return <Script data={data} />
}
