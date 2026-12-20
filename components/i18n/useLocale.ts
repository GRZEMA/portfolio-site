'use client'

import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { isLocale, localizePath, defaultLocale, type Locale } from '@/lib/locale'

export function useLocale(): Locale {
	const { i18n } = useTranslation()
	return isLocale(i18n.language) ? i18n.language : defaultLocale
}

/** Returns a function that prefixes internal paths with the current locale. */
export function useLocalizedHref() {
	const locale = useLocale()
	return useCallback((path: string) => localizePath(locale, path), [locale])
}
