'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Button from '@/components/multi-page-components/UI/Button'
import ProcessSteps from '@/components/services-page/ProcessSteps'
import { siteConfig } from '@/lib/seo'

type Offer = { title: string; description: string; example: string; benefit: string }
type Case = {
	id: string
	name: string
	tagline: string
	url: string
	built: string[]
	relevance: string
}
type ClientCase = { title: string; client: string; problem: string; result: string }
type HonestItem = { title: string; body: string }

const fadeUp = {
	initial: { opacity: 0, y: 20 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
}

const ServicesPageContent = (): JSX.Element => {
	const { t } = useTranslation()
	const offers = t('services.offers', { returnObjects: true }) as Offer[]
	const cases = t('services.cases', { returnObjects: true }) as Case[]
	// Client case studies: add real ones to locales/*.json -> services.clientCases.
	// The section stays hidden while the list is empty.
	const clientCases = t('services.clientCases', { returnObjects: true }) as ClientCase[]
	const honestItems = t('services.honestItems', { returnObjects: true }) as HonestItem[]

	return (
		<main className='text-text'>
			{/* Hero */}
			<section className='relative overflow-hidden bg-mesh-hero pb-16 pt-32 sm:pb-20 sm:pt-40'>
				<div className='container relative z-10 max-w-6xl'>
					<motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
						<p className='mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-signal'>
							{t('services.title')}
						</p>
						<h1 className='max-w-4xl font-display text-3xl font-extrabold leading-tight tracking-tight text-text sm:text-5xl lg:text-[3.4rem]'>
							{t('services.subtitle')}
						</h1>
						<p className='mt-6 max-w-2xl text-lg leading-relaxed text-muted'>
							{t('services.lead')}
						</p>
						<div className='mt-8 flex flex-wrap gap-3'>
							<Button href='/contact' size='lg'>
								{t('services.ctaPrimary')}
							</Button>
							<Button href='/appointments' variant='ghost' size='lg'>
								{t('services.ctaSecondary')}
							</Button>
						</div>
						<p className='mt-6 max-w-2xl text-sm text-sand'>{t('services.availabilityNote')}</p>
					</motion.div>
				</div>
			</section>

			{/* Offer */}
			<section id='offer' className='scroll-mt-28 py-16 sm:py-24'>
				<div className='container max-w-6xl'>
					<h2 className='font-display text-3xl font-bold text-text sm:text-4xl'>
						{t('services.offerTitle')}
					</h2>
					<p className='mt-3 max-w-2xl text-muted'>{t('services.offerSubtitle')}</p>
					<div className='mt-10 grid gap-5 md:grid-cols-2'>
						{offers.map((offer, index) => (
							<motion.article
								key={offer.title}
								{...fadeUp}
								transition={{ delay: index * 0.05 }}
								className={`flex flex-col rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-signal/40 sm:p-8 ${
									index === offers.length - 1 && offers.length % 2 === 1 ? 'md:col-span-2' : ''
								}`}>
								<span className='mb-4 block font-display text-sm font-bold text-signal'>
									{String(index + 1).padStart(2, '0')}
								</span>
								<h3 className='font-display text-xl font-semibold text-text sm:text-2xl'>
									{offer.title}
								</h3>
								<p className='mt-3 leading-relaxed text-muted'>{offer.description}</p>
								<p className='mt-4 rounded-2xl border border-line bg-elevated px-4 py-3 text-sm leading-relaxed text-text/80'>
									<span className='font-semibold text-sand'>{t('services.exampleLabel')}: </span>
									{offer.example}
								</p>
								<p className='mt-4 text-sm leading-relaxed text-text/90'>
									<span className='font-semibold text-signal'>{t('services.benefitLabel')}: </span>
									{offer.benefit}
								</p>
							</motion.article>
						))}
					</div>
				</div>
			</section>

			{/* Case studies */}
			<section id='cases' className='scroll-mt-28 bg-mesh-section py-16 sm:py-24'>
				<div className='container max-w-6xl'>
					<h2 className='font-display text-3xl font-bold text-text sm:text-4xl'>
						{t('services.casesTitle')}
					</h2>
					<p className='mt-3 max-w-3xl leading-relaxed text-muted'>{t('services.casesIntro')}</p>

					<div className='mt-10 grid gap-6 lg:grid-cols-2'>
						{cases.map((item, index) => (
							<motion.article
								key={item.id}
								{...fadeUp}
								transition={{ delay: index * 0.08 }}
								className='flex flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8'>
								<p className='text-sm font-semibold uppercase tracking-[0.18em] text-muted'>
									{item.tagline}
								</p>
								<h3 className='mt-2 font-display text-3xl font-bold text-text'>{item.name}</h3>
								<h4 className='mt-6 font-display text-base font-semibold text-text'>
									{t('services.casesBuiltLabel')}
								</h4>
								<ul className='mt-3 space-y-2'>
									{item.built.map((line) => (
										<li
											key={line}
											className='flex gap-3 text-muted before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-signal before:content-[""]'>
											{line}
										</li>
									))}
								</ul>
								<h4 className='mt-6 font-display text-base font-semibold text-text'>
									{t('services.casesRelevanceLabel')}
								</h4>
								<p className='mt-2 leading-relaxed text-text/80'>{item.relevance}</p>
								<div className='mt-auto flex flex-wrap gap-3 pt-8'>
									<Button href={item.url} external variant='outline'>
										{t('common.viewLive')} ↗
									</Button>
									<Button href={`/portfolio#${item.id}`} variant='ghost'>
										{t('common.explore')}
									</Button>
								</div>
							</motion.article>
						))}
					</div>

					{clientCases.length > 0 && (
						<div className='mt-16'>
							<h3 className='font-display text-2xl font-bold text-text'>
								{t('services.clientCasesTitle')}
							</h3>
							<div className='mt-6 grid gap-5 md:grid-cols-2'>
								{clientCases.map((item) => (
									<article
										key={item.title}
										className='rounded-3xl border border-line bg-surface p-6'>
										<p className='text-sm text-muted'>{item.client}</p>
										<h4 className='mt-1 font-display text-xl font-semibold text-text'>
											{item.title}
										</h4>
										<p className='mt-3 text-muted'>{item.problem}</p>
										<p className='mt-3 text-text/90'>{item.result}</p>
									</article>
								))}
							</div>
						</div>
					)}
				</div>
			</section>

			{/* Process */}
			<section id='process' className='scroll-mt-28 py-16 sm:py-24'>
				<div className='container max-w-6xl'>
					<h2 className='mb-10 font-display text-3xl font-bold text-text sm:text-4xl'>
						{t('services.processTitle')}
					</h2>
					<ProcessSteps />
				</div>
			</section>

			{/* Honest terms */}
			<section className='pb-16 sm:pb-24'>
				<div className='container max-w-6xl'>
					<h2 className='mb-10 font-display text-3xl font-bold text-text sm:text-4xl'>
						{t('services.honestTitle')}
					</h2>
					<div className='grid gap-4 md:grid-cols-2'>
						{honestItems.map((item, index) => (
							<motion.div
								key={item.title}
								{...fadeUp}
								transition={{ delay: index * 0.04 }}
								className='rounded-2xl border border-line bg-surface/60 px-6 py-5'>
								<h3 className='font-display text-lg font-semibold text-text'>{item.title}</h3>
								<p className='mt-2 leading-relaxed text-muted'>{item.body}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className='pb-20 pt-4'>
				<div className='container max-w-6xl'>
					<div className='rounded-[2rem] border border-line bg-elevated px-8 py-12 text-center sm:px-12'>
						<h2 className='font-display text-3xl font-bold text-text sm:text-4xl'>
							{t('services.ctaTitle')}
						</h2>
						<p className='mx-auto mt-4 max-w-xl text-muted'>{t('services.ctaBody')}</p>
						<div className='mt-8 flex flex-wrap justify-center gap-3'>
							<Button href='/contact' size='lg'>
								{t('services.ctaButton')}
							</Button>
							<Button href='/appointments' variant='ghost' size='lg'>
								{t('services.ctaBook')}
							</Button>
						</div>
						<p className='mt-6 text-sm text-muted'>
							{t('services.ctaEmail')}{' '}
							<Link
								href={`mailto:${siteConfig.email}`}
								className='font-medium text-signal hover:underline'>
								{siteConfig.email}
							</Link>
						</p>
					</div>
				</div>
			</section>
		</main>
	)
}

export default ServicesPageContent
