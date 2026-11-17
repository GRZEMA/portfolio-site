const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export function clientIp(req: Request): string {
	const forwarded = req.headers.get('x-forwarded-for')
	if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown'
	return req.headers.get('x-real-ip') ?? 'unknown'
}

/**
 * Verifies a Cloudflare Turnstile token server-side.
 * When TURNSTILE_SECRET_KEY is not set, verification is skipped (with a warning)
 * so local development and not-yet-configured deployments keep working.
 */
export async function verifyTurnstile(token: unknown, ip?: string): Promise<boolean> {
	const secret = process.env.TURNSTILE_SECRET_KEY
	if (!secret) {
		console.warn('TURNSTILE_SECRET_KEY is not set; skipping bot verification')
		return true
	}
	if (typeof token !== 'string' || !token || token.length > 2048) return false

	const form = new URLSearchParams({ secret, response: token })
	if (ip && ip !== 'unknown') form.set('remoteip', ip)

	try {
		const response = await fetch(SITEVERIFY_URL, {
			method: 'POST',
			body: form,
			cache: 'no-store',
		})
		const result: { success?: boolean; 'error-codes'?: string[] } = await response.json()
		if (!result.success) {
			console.warn('Turnstile verification failed', result['error-codes'])
		}
		return result.success === true
	} catch (error) {
		console.error('Turnstile siteverify request failed', error)
		return false
	}
}
