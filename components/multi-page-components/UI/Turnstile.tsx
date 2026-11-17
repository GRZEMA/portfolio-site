'use client'

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

type TurnstileOptions = {
	sitekey: string
	theme?: 'light' | 'dark' | 'auto'
	language?: string
	action?: string
	callback?: (token: string) => void
	'expired-callback'?: () => void
	'error-callback'?: () => void
}

type TurnstileApi = {
	render: (container: HTMLElement, options: TurnstileOptions) => string
	reset: (widgetId?: string) => void
	remove: (widgetId: string) => void
}

declare global {
	interface Window {
		turnstile?: TurnstileApi
	}
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''

let scriptPromise: Promise<TurnstileApi> | null = null

function loadTurnstile(): Promise<TurnstileApi> {
	if (window.turnstile) return Promise.resolve(window.turnstile)
	if (scriptPromise) return scriptPromise
	scriptPromise = new Promise((resolve, reject) => {
		const script = document.createElement('script')
		script.src = SCRIPT_SRC
		script.async = true
		script.defer = true
		script.onload = () =>
			window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile unavailable'))
		script.onerror = () => {
			scriptPromise = null
			script.remove()
			reject(new Error('Failed to load Turnstile'))
		}
		document.head.appendChild(script)
	})
	return scriptPromise
}

export type TurnstileHandle = { reset: () => void }

type Props = {
	onToken: (token: string) => void
	action?: string
	language?: string
}

/** Cloudflare Turnstile widget. Renders nothing when no site key is configured. */
const Turnstile = forwardRef<TurnstileHandle, Props>(function Turnstile(
	{ onToken, action, language },
	ref
) {
	const containerRef = useRef<HTMLDivElement>(null)
	const widgetIdRef = useRef<string | null>(null)
	const onTokenRef = useRef(onToken)
	onTokenRef.current = onToken

	useImperativeHandle(ref, () => ({
		reset: () => {
			onTokenRef.current('')
			if (widgetIdRef.current && window.turnstile) {
				window.turnstile.reset(widgetIdRef.current)
			}
		},
	}))

	useEffect(() => {
		if (!TURNSTILE_SITE_KEY || !containerRef.current) return
		let cancelled = false

		loadTurnstile()
			.then((api) => {
				if (cancelled || !containerRef.current) return
				widgetIdRef.current = api.render(containerRef.current, {
					sitekey: TURNSTILE_SITE_KEY,
					theme: 'dark',
					language,
					action,
					callback: (token) => onTokenRef.current(token),
					'expired-callback': () => onTokenRef.current(''),
					'error-callback': () => onTokenRef.current(''),
				})
			})
			.catch((error) => console.error(error))

		return () => {
			cancelled = true
			if (widgetIdRef.current && window.turnstile) {
				window.turnstile.remove(widgetIdRef.current)
			}
			widgetIdRef.current = null
		}
	}, [action, language])

	if (!TURNSTILE_SITE_KEY) return null
	return <div ref={containerRef} className='flex min-h-[65px] justify-center' />
})

export default Turnstile
