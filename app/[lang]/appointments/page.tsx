import AppointmentPage from '@/components/appointments/AppointmentPage'
import { createPageMetadata, metaText, toLocale } from '@/lib/metadata'

export function generateMetadata({ params }: { params: { lang: string } }) {
	const locale = toLocale(params.lang)
	return createPageMetadata({
		locale,
		title: metaText(locale, 'appointmentsTitle'),
		description: metaText(locale, 'appointmentsDescription'),
		path: '/appointments',
	})
}

const Page = (): JSX.Element => {
	return <AppointmentPage />
}

export default Page
