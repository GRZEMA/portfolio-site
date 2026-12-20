'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
	languageLabels,
	localeCookie,
	localizePath,
	locales,
	stripLocale,
	type Locale,
} from '@/lib/locale'
import { useLocale } from './useLocale'

const LanguageSwitcher = (): JSX.Element => {
	const current = useLocale()
	const pathname = usePathname() ?? '/'
	const [hash, setHash] = useState('')

	useEffect(() => {
		const update = () => setHash(window.location.hash)
		update()
		window.addEventListener('hashchange', update)
		return () => window.removeEventListener('hashchange', update)
	}, [pathname])

	const remember = (code: Locale) => {
		document.cookie = `${localeCookie}=${code}; path=/; max-age=31536000; samesite=lax`
	}

	const basePath = stripLocale(pathname)

	return (
		<div
			className='inline-flex items-center rounded-full border border-line bg-surface/80 p-1 text-xs font-semibold tracking-wide'
			role='group'
			aria-label='Language'>
			{locales.map((code) => (
				<Link
					key={code}
					href={`${localizePath(code, basePath)}${hash}`}
					hrefLang={code}
					onClick={() => remember(code)}
					className={`rounded-full px-2.5 py-1 transition-colors duration-200 ${
						current === code ? 'bg-signal text-ink' : 'text-muted hover:text-text'
					}`}
					aria-current={current === code ? 'true' : undefined}>
					{languageLabels[code]}
				</Link>
			))}
		</div>
	)
}

export default LanguageSwitcher
