import { motion } from 'framer-motion'
import { FaStar, FaCalendarAlt, FaUsers, FaThumbsUp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaStar, FaCalendarAlt, FaUsers, FaThumbsUp }

export default function TrustBar() {
  return (
    <section className="bg-white py-10 shadow-sm">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.trustBadges.map((badge, i) => {
            const Icon = iconMap[badge.icon]
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-2"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center">
                  <Icon className="text-[var(--color-primary)]" size={20} />
                </div>
                <span className="font-heading font-extrabold text-3xl text-[var(--color-primary-dark)]">
                  {badge.value}
                </span>
                <span className="font-body text-sm text-[var(--color-text-light)] leading-tight">
                  {badge.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
