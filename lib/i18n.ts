'use client'

import { createInstance, type i18n as I18nInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { dictionaries } from '@/lib/dictionaries'
import type { Locale } from '@/lib/locale'


const instances: Partial<Record<Locale, I18nInstance>> = {}

/**
 * One i18next instance per locale. The language comes from the URL
 * (/pl, /en), so server and client render the same text.
 */
export function getI18n(locale: Locale): I18nInstance {
	const cached = instances[locale]
	if (cached) return cached

	const instance = createInstance()
	instance.use(initReactI18next).init({
		resources: {
			en: { translation: dictionaries.en },
			pl: { translation: dictionaries.pl },
		},
		lng: locale,
		fallbackLng: 'en',
		supportedLngs: ['en', 'pl'],
		interpolation: { escapeValue: false },
		initAsync: false,
	})
	instances[locale] = instance
	return instance
}
