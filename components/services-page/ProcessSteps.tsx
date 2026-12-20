'use client'

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

type Step = { title: string; description: string }

const ProcessSteps = ({ compact = false }: { compact?: boolean }): JSX.Element => {
	const { t } = useTranslation()
	const steps = t('services.steps', { returnObjects: true }) as Step[]

	return (
		<ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
			{steps.map((step, index) => (
				<motion.li
					key={step.title}
					initial={{ opacity: 0, y: 16 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ delay: index * 0.06 }}
					className='relative rounded-3xl border border-line bg-surface p-6'>
					<span className='flex h-9 w-9 items-center justify-center rounded-full bg-signal/15 font-display text-sm font-bold text-signal'>
						{index + 1}
					</span>
					<h3 className='mt-4 font-display text-lg font-semibold text-text'>{step.title}</h3>
					{!compact && (
						<p className='mt-2 text-sm leading-relaxed text-muted'>{step.description}</p>
					)}
				</motion.li>
			))}
		</ol>
	)
}

export default ProcessSteps
