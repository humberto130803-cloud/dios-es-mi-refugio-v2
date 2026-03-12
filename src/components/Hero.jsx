import { motion } from 'framer-motion'
import { FaWhatsapp, FaStar, FaShieldAlt } from 'react-icons/fa'
import { FiChevronDown } from 'react-icons/fi'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteConfig.photos.hero}')` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B6FA0]/90 via-[#3A8FC7]/75 to-[#5BAD8F]/60" />

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[var(--color-accent)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-secondary)]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5 text-sm font-body font-medium mb-6"
        >
          <FaShieldAlt className="text-[var(--color-accent)]" size={13} />
          Guardería Infantil de Confianza en Obarrio, Panamá
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight mb-4 drop-shadow-lg"
        >
          El hogar de tu hijo
          <span className="block text-[var(--color-accent)] drop-shadow-md">cuando no estás</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Un espacio limpio, seguro y lleno de amor donde los niños crecen felices mientras tú trabajas con tranquilidad.
        </motion.p>

        {/* Rating pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-8"
        >
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-[var(--color-accent)]" size={14} />
          ))}
          <span className="font-body font-bold text-white ml-1">4.9</span>
          <span className="font-body text-white/75 text-sm">en Google</span>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1aab52] text-white font-body font-bold px-8 py-4 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-0.5"
          >
            <FaWhatsapp size={22} />
            Contáctanos por WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm border border-white/40 hover:bg-white/30 text-white font-body font-semibold px-8 py-4 rounded-full text-lg transition-all duration-200"
          >
            📞 {siteConfig.phoneFormatted}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 animate-bounce"
      >
        <FiChevronDown size={28} />
      </motion.div>
    </section>
  )
}
