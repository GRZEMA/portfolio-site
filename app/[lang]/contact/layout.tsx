import { createPageMetadata, metaText, toLocale } from '@/lib/metadata'

export function generateMetadata({ params }: { params: { lang: string } }) {
	const locale = toLocale(params.lang)
	return createPageMetadata({
		locale,
		title: metaText(locale, 'contactTitle'),
		description: metaText(locale, 'contactDescription'),
		path: '/contact',
	})
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
	return children
}
