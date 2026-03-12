import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import { SiGoogle } from 'react-icons/si'
import siteConfig from '../siteConfig'

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <FaStar key={i} className="text-[var(--color-accent)]" size={14} />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="opiniones" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-body text-[var(--color-primary)] font-semibold uppercase tracking-widest text-sm mb-3"
          >
            Lo que dicen las familias
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-4xl md:text-5xl text-[var(--color-text)] mb-3"
          >
            Opiniones reales
          </motion.h2>

          {/* Overall rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-3 bg-[var(--color-neutral)] rounded-full px-6 py-3 mt-4"
          >
            <SiGoogle className="text-[#4285F4]" size={20} />
            <span className="font-heading font-extrabold text-2xl text-[var(--color-text)]">4.9</span>
            <StarRow />
            <span className="font-body text-[var(--color-text-light)] text-sm">en Google Reviews</span>
          </motion.div>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[var(--color-neutral)] rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow relative"
            >
              {/* Quote icon */}
              <FaQuoteLeft className="text-[var(--color-primary)]/15 absolute top-4 right-4" size={32} />

              <StarRow count={review.stars} />

              <p className="font-body text-[var(--color-text)] text-sm leading-relaxed mt-3 mb-5">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-bold text-white text-sm">{review.initials}</span>
                </div>
                <div>
                  <p className="font-body font-semibold text-[var(--color-text)] text-sm">{review.name}</p>
                  {review.badge && (
                    <p className="font-body text-[var(--color-primary)] text-xs">{review.badge}</p>
                  )}
                </div>
                <SiGoogle className="text-[#4285F4] ml-auto flex-shrink-0" size={16} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Invite more reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <p className="font-body text-[var(--color-text-light)] text-sm">
            ¿Tu hijo asiste a nuestra guardería?{' '}
            <a
              href="https://maps.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-primary)] font-semibold hover:underline"
            >
              Deja tu reseña en Google
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
