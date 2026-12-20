import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale, isLocale, localeCookie, type Locale } from '@/lib/locale'

function preferredLocale(req: NextRequest): Locale {
	const saved = req.cookies.get(localeCookie)?.value
	if (isLocale(saved)) return saved

	const header = req.headers.get('accept-language')
	if (!header) return defaultLocale

	const ranked = header
		.split(',')
		.map((part) => {
			const [tag, q] = part.trim().split(';q=')
			return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 }
		})
		.sort((a, b) => b.q - a.q)

	for (const { tag } of ranked) {
		if (tag.startsWith('pl')) return 'pl'
		if (tag.startsWith('en')) return 'en'
	}
	return defaultLocale
}

export function middleware(req: NextRequest) {
	const { pathname, search } = req.nextUrl
	const first = pathname.split('/')[1]
	if (isLocale(first)) return NextResponse.next()

	const url = req.nextUrl.clone()
	url.pathname = `/${preferredLocale(req)}${pathname === '/' ? '' : pathname}`
	url.search = search
	// 307: the target depends on the visitor's language, so don't cache it as permanent.
	const response = NextResponse.redirect(url, 307)
	response.headers.set('Vary', 'Accept-Language, Cookie')
	return response
}

export const config = {
	// Skip API, Next internals, the owner-only appointment review pages and static files.
	matcher: [
		'/((?!api|_next|appointments/respond|sitemap.xml|robots.txt|.*\\..*).*)',
	],
}
