import { Syne, Plus_Jakarta_Sans } from 'next/font/google'

export const syne = Syne({
	subsets: ['latin', 'latin-ext'],
	display: 'swap',
	weight: ['500', '600', '700', '800'],
	variable: '--font-syne',
})

export const jakarta = Plus_Jakarta_Sans({
	subsets: ['latin', 'latin-ext'],
	display: 'swap',
	weight: ['300', '400', '500', '600', '700'],
	variable: '--font-jakarta',
})
