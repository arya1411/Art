import { motion } from 'framer-motion'
import { ZoomIn } from 'lucide-react'

export default function ArtworkCard({ src, title, category, dimensions = 'A4 / A3', medium = 'Graphite & Charcoal' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative cursor-pointer overflow-hidden rounded-sm bg-sand-100 dark:bg-sand-800 border border-sand-200/30 dark:border-sand-850 aspect-[3/4] shadow-sm hover:shadow-lg transition-all duration-500"
    >
      {/* Image Container */}
      <div className="w-full h-full overflow-hidden relative">
        <img
          src={src}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:scale-105"
        />
        
        {/* Subtle vignette/gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-sand-900/80 via-sand-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      </div>

      {/* Info Badge (Permanent top-left overlay) */}
      <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-sand-50/90 dark:bg-sand-900/90 backdrop-blur-xs font-sans text-[10px] tracking-widest uppercase font-semibold border border-sand-200/50 dark:border-sand-800/50 text-brand-gold">
        {category}
      </span>

      {/* Glassmorphic Hover Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400 ease-[0.16, 1, 0.3, 1] z-20">
        
        {/* Zoom Icon indicator */}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-sand-50/20 backdrop-blur-md border border-sand-50/30 flex items-center justify-center text-sand-50">
          <ZoomIn size={14} />
        </div>

        <div className="space-y-1">
          <h3 className="font-sans text-xl md:text-2xl text-sand-50 font-medium tracking-wide">
            {title}
          </h3>
          
          <div className="flex items-center gap-2 text-xs text-sand-200/80 font-sans">
            <span>{medium}</span>
            <span className="w-1 h-1 rounded-full bg-brand-gold" />
            <span>{dimensions}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
