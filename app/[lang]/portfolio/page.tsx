import PortfolioPageContent from '@/components/portfolio-page/PortfolioPageContent'
import { createPageMetadata, metaText, toLocale } from '@/lib/metadata'

export function generateMetadata({ params }: { params: { lang: string } }) {
	const locale = toLocale(params.lang)
	return createPageMetadata({
		locale,
		title: metaText(locale, 'portfolioTitle'),
		description: metaText(locale, 'portfolioDescription'),
		path: '/portfolio',
	})
}

const PortfolioPage = (): JSX.Element => {
	return <PortfolioPageContent />
}

export default PortfolioPage
