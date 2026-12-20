import { notFound } from 'next/navigation'

// Unknown paths under /pl or /en render the localized not-found page.
export default function CatchAll() {
	notFound()
}
