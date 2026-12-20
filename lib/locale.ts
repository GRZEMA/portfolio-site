export const locales = ['pl', 'en'] as const
export type Locale = (typeof locales)[number]

/** Used when a visitor's language can't be detected (Polish market first). */
export const defaultLocale: Locale = 'pl'
export const localeCookie = 'portfolio-lang'

export const languageLabels: Record<Locale, string> = {
	pl: 'PL',
	en: 'EN',
}

export const ogLocales: Record<Locale, string> = {
	pl: 'pl_PL',
	en: 'en_US',
}

export const isLocale = (value: unknown): value is Locale =>
	typeof value === 'string' && (locales as readonly string[]).includes(value)

/** Prefix an internal path ("/services", "/#about") with a locale. */
export function localizePath(locale: Locale, path = '/'): string {
	if (!path.startsWith('/')) return path
	if (path === '/') return `/${locale}`
	if (path.startsWith('/#') || path.startsWith('/?')) return `/${locale}${path.slice(1)}`
	const first = path.split(/[/?#]/)[1]
	if (isLocale(first)) return path
	return `/${locale}${path}`
}

/** Strip a leading locale segment: "/pl/services" -> "/services". */
export function stripLocale(pathname: string): string {
	const parts = pathname.split('/')
	if (isLocale(parts[1])) {
		const rest = `/${parts.slice(2).join('/')}`
		return rest === '/' ? '/' : rest.replace(/\/$/, '')
	}
	return pathname || '/'
}
