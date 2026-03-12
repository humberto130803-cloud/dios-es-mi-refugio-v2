import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaClock, FaWhatsapp } from 'react-icons/fa'
import { FiPhone } from 'react-icons/fi'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 bg-[var(--color-neutral)]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-body text-[var(--color-primary)] font-semibold uppercase tracking-widest text-sm mb-3"
          >
            Encuéntranos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-4xl md:text-5xl text-[var(--color-text)]"
          >
            Nuestra ubicación
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl h-80 lg:h-96 bg-gray-200"
          >
            <iframe
              title="Mapa Dios Es Mi Refugio"
              src={siteConfig.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Address */}
            <div className="bg-white rounded-2xl p-5 flex gap-4 shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-light)] flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-[var(--color-primary)]" size={18} />
              </div>
              <div>
                <p className="font-body font-semibold text-[var(--color-text)] mb-1">Dirección</p>
                <p className="font-body text-[var(--color-text-light)] text-sm leading-relaxed">
                  {siteConfig.address}
                </p>
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-[var(--color-primary)] text-sm font-semibold hover:underline"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-5 flex gap-4 shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                <FaClock className="text-emerald-600" size={18} />
              </div>
              <div>
                <p className="font-body font-semibold text-[var(--color-text)] mb-2">Horarios</p>
                {siteConfig.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4 text-sm mb-1">
                    <span className="font-body text-[var(--color-text)]">{h.day}</span>
                    <span className="font-body text-[var(--color-text-light)]">{h.hours}</span>
                  </div>
                ))}
                <p className="font-body text-xs text-[var(--color-primary)] mt-2">
                  * Contáctanos para confirmar horario exacto
                </p>
              </div>
            </div>

            {/* Contact buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1aab52] text-white font-body font-semibold py-3.5 rounded-xl transition-colors"
              >
                <FaWhatsapp size={18} />
                WhatsApp
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex-1 flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-body font-semibold py-3.5 rounded-xl transition-colors"
              >
                <FiPhone size={18} />
                Llamar
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
