import { motion } from 'framer-motion'
import {
  FaBaby, FaShieldAlt, FaClock, FaHeart, FaUsers, FaStar
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaBaby, FaShieldAlt, FaClock, FaHeart, FaUsers, FaStar }

const cardColors = [
  { bg: 'bg-[var(--color-primary-light)]', icon: 'text-[var(--color-primary)]', border: 'border-[var(--color-primary)]/20' },
  { bg: 'bg-emerald-50', icon: 'text-emerald-600', border: 'border-emerald-200' },
  { bg: 'bg-amber-50', icon: 'text-amber-500', border: 'border-amber-200' },
  { bg: 'bg-rose-50', icon: 'text-rose-500', border: 'border-rose-200' },
  { bg: 'bg-violet-50', icon: 'text-violet-500', border: 'border-violet-200' },
  { bg: 'bg-sky-50', icon: 'text-sky-500', border: 'border-sky-200' },
]

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-20 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${siteConfig.photos.services}')` }}
      />
      <div className="absolute inset-0 bg-[var(--color-primary-dark)]/93" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-body text-[var(--color-accent)] font-semibold uppercase tracking-widest text-sm mb-3"
          >
            Lo que ofrecemos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-4"
          >
            Nuestros servicios
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-body text-white/70 text-lg max-w-2xl mx-auto"
          >
            Todo lo que tu hijo necesita para crecer seguro, feliz y amado, en un solo lugar.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            const colors = cardColors[i % cardColors.length]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/10"
              >
                <div className={`w-12 h-12 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-4`}>
                  <Icon className={colors.icon} size={22} />
                </div>
                <h3 className="font-heading font-bold text-xl text-[var(--color-text)] mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-[var(--color-text-light)] text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-[var(--color-text)] font-body font-bold px-10 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Consulta disponibilidad
          </a>
        </motion.div>
      </div>
    </section>
  )
}
