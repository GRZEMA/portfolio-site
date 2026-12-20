import ServicesPageContent from '@/components/services-page/ServicesPageContent'
import { createPageMetadata, metaText, toLocale } from '@/lib/metadata'
import { ServicesJsonLd } from '@/components/seo/JsonLd'

export function generateMetadata({ params }: { params: { lang: string } }) {
	const locale = toLocale(params.lang)
	return createPageMetadata({
		locale,
		title: metaText(locale, 'servicesTitle'),
		description: metaText(locale, 'servicesDescription'),
		path: '/services',
	})
}

const ServicesPage = ({ params }: { params: { lang: string } }): JSX.Element => {
	return (
		<>
			<ServicesJsonLd locale={toLocale(params.lang)} />
			<ServicesPageContent />
		</>
	)
}

export default ServicesPage
