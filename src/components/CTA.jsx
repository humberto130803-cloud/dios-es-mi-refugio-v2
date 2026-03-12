import { motion } from 'framer-motion'
import { FaWhatsapp, FaStar } from 'react-icons/fa'
import { FiPhone } from 'react-icons/fi'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${siteConfig.photos.cta}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-secondary-dark)]/95 to-[var(--color-primary-dark)]/90" />

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-[var(--color-accent)]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white">
        {/* Stars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center gap-1 mb-5"
        >
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-[var(--color-accent)]" size={20} />
          ))}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-4xl md:text-5xl mb-4 leading-tight"
        >
          Tu hijo merece el mejor cuidado
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-lg text-white/85 mb-10 leading-relaxed"
        >
          Únete a las familias que ya confían en nosotros. Agenda una visita hoy mismo y conoce el ambiente cálido y seguro que le espera a tu pequeño.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1aab52] text-white font-body font-bold px-10 py-4 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-0.5"
          >
            <FaWhatsapp size={22} />
            Escríbenos por WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm border border-white/40 hover:bg-white/30 text-white font-body font-semibold px-8 py-4 rounded-full text-lg transition-all duration-200"
          >
            <FiPhone size={18} />
            {siteConfig.phoneFormatted}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
