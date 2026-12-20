'use client'

import { ReactNode } from 'react'
import { I18nextProvider } from 'react-i18next'
import { getI18n } from '@/lib/i18n'
import type { Locale } from '@/lib/locale'

export default function I18nProvider({
	locale,
	children,
}: {
	locale: Locale
	children: ReactNode
}) {
	return <I18nextProvider i18n={getI18n(locale)}>{children}</I18nextProvider>
}
