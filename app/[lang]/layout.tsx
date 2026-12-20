import '../globals.css'
import { notFound } from 'next/navigation'
import Navigation from '../Navigation'
import Footer from '@/components/multi-page-components/Footer/Footer'
import NextTopLoader from 'nextjs-toploader'
import { Metadata } from 'next'
import ModalContextProvider from '../store/modal-context'
import { Analytics } from '@vercel/analytics/react'
import I18nProvider from '@/components/i18n/I18nProvider'
import { JsonLd } from '@/components/seo/JsonLd'
import { siteConfig } from '@/lib/seo'
import { isLocale, locales } from '@/lib/locale'
import { metaText, toLocale } from '@/lib/metadata'
import { syne, jakarta } from '@/lib/fonts'

export const dynamicParams = false

export function generateStaticParams() {
	return locales.map((lang) => ({ lang }))
}

export function generateMetadata({
	params,
}: {
	params: { lang: string }
}): Metadata {
	const locale = toLocale(params.lang)
	return {
		metadataBase: new URL(siteConfig.url),
		title: {
			default: metaText(locale, 'homeTitle'),
			template: `%s | ${siteConfig.name}`,
		},
		description: metaText(locale, 'homeDescription'),
		applicationName: siteConfig.name,
		authors: [{ name: siteConfig.name, url: siteConfig.url }],
		creator: siteConfig.name,
		publisher: siteConfig.name,
		category: 'technology',
		icons: {
			icon: [
				{ url: '/favicon.svg', type: 'image/svg+xml' },
				{ url: '/favicon.ico', sizes: 'any' },
				{ url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
				{ url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
			],
			apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
		},
		manifest: '/site.webmanifest',
		verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
			? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
			: undefined,
	}
}

export default function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode
	params: { lang: string }
}) {
	if (!isLocale(params.lang)) notFound()
	const locale = params.lang

	return (
		<html lang={locale} className={`${syne.variable} ${jakarta.variable} scroll-smooth`}>
			<body className='min-h-screen bg-ink text-text'>
				<JsonLd locale={locale} />
				<I18nProvider locale={locale}>
					<ModalContextProvider>
						<Navigation />
						<NextTopLoader color='#3DFFC8' showSpinner={false} />
						{children}
						<Footer />
						<Analytics />
					</ModalContextProvider>
				</I18nProvider>
			</body>
		</html>
	)
}
