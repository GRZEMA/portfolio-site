import AboutSection from '@/components/home-page/AboutSection/AboutSection'
import WelcomeSection from '@/components/home-page/WelcomeSection/WelcomeSection'
import PortfolioSection from '@/components/home-page/PortfolioSection/PortfolioSection'
import AiServicesTeaser from '@/components/home-page/AiServicesTeaser/AiServicesTeaser'
import { createPageMetadata, metaText, toLocale } from '@/lib/metadata'

export function generateMetadata({ params }: { params: { lang: string } }) {
	const locale = toLocale(params.lang)
	return createPageMetadata({
		locale,
		title: metaText(locale, 'homeTitle'),
		description: metaText(locale, 'homeDescription'),
		path: '/',
	})
}

export default function Home() {
	return (
		<main className='flex flex-col items-center text-text'>
			<WelcomeSection />
			<AiServicesTeaser />
			<PortfolioSection />
			<AboutSection />
		</main>
	)
}
