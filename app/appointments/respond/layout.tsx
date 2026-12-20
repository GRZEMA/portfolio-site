import '../../globals.css'
import { Metadata } from 'next'
import I18nProvider from '@/components/i18n/I18nProvider'
import { syne, jakarta } from '@/lib/fonts'
import { siteConfig } from '@/lib/seo'

// Owner-only pages opened from appointment emails. They sit outside the
// /pl and /en routes, so this is their own root layout.
export const metadata: Metadata = {
	metadataBase: new URL(siteConfig.url),
	title: 'Review appointment | Dawid Krzemiński',
	description: 'Confirm or decline an appointment request.',
	robots: { index: false, follow: false },
	icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export default function RespondLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang='pl' className={`${syne.variable} ${jakarta.variable}`}>
			<body className='min-h-screen bg-ink text-text'>
				<I18nProvider locale='pl'>{children}</I18nProvider>
			</body>
		</html>
	)
}
