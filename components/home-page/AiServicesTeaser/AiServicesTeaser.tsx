'use client'

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Button from '@/components/multi-page-components/UI/Button'
import ProcessSteps from '@/components/services-page/ProcessSteps'

type Offer = { title: string; benefit: string }

const AiServicesTeaser = (): JSX.Element => {
	const { t } = useTranslation()
	const offers = t('services.offers', { returnObjects: true }) as Offer[]

	return (
		<section id='ai' className='w-full scroll-mt-28 py-20 sm:py-28'>
			<div className='container max-w-6xl'>
				<motion.div
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className='max-w-3xl'>
					<p className='mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-signal'>
						{t('home.teaserEyebrow')}
					</p>
					<h2 className='font-display text-3xl font-bold text-text sm:text-4xl lg:text-5xl'>
						{t('home.teaserTitle')}
					</h2>
					<p className='mt-5 text-lg leading-relaxed text-muted'>{t('home.teaserBody')}</p>
				</motion.div>

				<ul className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
					{offers.map((offer, index) => (
						<motion.li
							key={offer.title}
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.05 }}
							className='rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-signal/40'>
							<span className='font-display text-sm font-bold text-signal'>
								{String(index + 1).padStart(2, '0')}
							</span>
							<h3 className='mt-3 font-display text-lg font-semibold text-text'>{offer.title}</h3>
							<p className='mt-2 text-sm leading-relaxed text-muted'>{offer.benefit}</p>
						</motion.li>
					))}
				</ul>

				<div className='mt-16'>
					<h3 className='mb-6 font-display text-xl font-semibold text-text'>
						{t('home.teaserProcessTitle')}
					</h3>
					<ProcessSteps compact />
				</div>

				<div className='mt-10'>
					<Button href='/services' size='lg'>
						{t('home.teaserButton')} →
					</Button>
				</div>
			</div>
		</section>
	)
}

export default AiServicesTeaser
