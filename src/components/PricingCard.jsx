import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function PricingCard({ title, price, description, features, popular = false, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col justify-between p-8 md:p-10 rounded-sm transition-all duration-300 border h-full ${
        popular
          ? 'bg-sand-100 dark:bg-sand-800 border-brand-gold shadow-lg scale-102 z-10'
          : 'bg-sand-50 dark:bg-sand-900/60 border-sand-200 dark:border-sand-800 hover:border-sand-300 dark:hover:border-sand-700 shadow-sm'
      }`}
    >
      {/* Popular Badge Ribbon */}
      {popular && (
        <span className="absolute -top-3 right-6 px-4 py-1 bg-brand-gold text-sand-50 font-sans text-[10px] tracking-widest uppercase font-semibold rounded-full shadow-sm">
          Most Popular
        </span>
      )}

      {/* Package Header */}
      <div className="space-y-4">
        <h3 className="font-sans text-2xl md:text-3xl text-sand-900 dark:text-sand-50 font-medium">
          {title}
        </h3>
        <p className="font-sans text-xs text-sand-800/60 dark:text-sand-100/60 leading-relaxed min-h-[40px]">
          {description}
        </p>

        {/* Pricing */}
        <div className="pt-2 flex items-baseline gap-1">
          <span className="font-sans text-sm text-sand-850/60 dark:text-sand-150/60">Starting at</span>
          <span className="font-sans text-4xl md:text-5xl font-semibold text-brand-gold">
            {price}
          </span>
        </div>

        <div className="h-px bg-sand-250 dark:bg-sand-800 my-6" />

        {/* Features list */}
        <ul className="space-y-3 font-sans text-sm">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sand-800/80 dark:text-sand-100/80">
              <span className="p-0.5 rounded-full bg-brand-gold/10 text-brand-gold shrink-0 mt-0.5">
                <Check size={12} />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Conversion Actions */}
      <div className="mt-8 pt-6 border-t border-sand-200/50 dark:border-sand-800/50">
        <button
          onClick={() => onSelect({ title, price })}
          className="flex items-center justify-center w-full py-3 bg-brand-gold hover:bg-brand-gold-dark text-sand-50 font-sans text-xs tracking-widest uppercase font-semibold rounded-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
        >
          <span>Select Package</span>
        </button>
      </div>
    </motion.div>
  )
}
