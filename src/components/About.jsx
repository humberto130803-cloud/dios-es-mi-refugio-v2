import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const highlights = [
  'Personal amoroso y comprometido con cada niño',
  'Instalaciones limpias, organizadas y seguras',
  'Horarios flexibles adaptados a padres trabajadores',
  'Ambiente de fe, respeto y valores cristianos',
  'Años de experiencia y familias que nos recomiendan',
  'Comunicación constante con los padres',
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-[var(--color-neutral)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src={siteConfig.photos.about}
                alt="Niños en guardería Dios Es Mi Refugio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary-dark)]/30 to-transparent" />
            </div>

            {/* Local photo card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-2xl shadow-xl p-3 w-36 md:w-44"
            >
              <div className="rounded-xl overflow-hidden aspect-square">
                <img
                  src={siteConfig.photos.local}
                  alt="Local de la guardería"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-center text-xs font-body font-semibold text-[var(--color-text)] mt-2">
                Nuestro local 📍
              </p>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -top-4 -left-4 bg-[var(--color-accent)] text-[var(--color-text)] rounded-2xl px-4 py-3 shadow-lg"
            >
              <span className="font-heading font-extrabold text-2xl block leading-none">4.9 ⭐</span>
              <span className="font-body text-xs font-medium">Google Reviews</span>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-[var(--color-primary)] font-semibold uppercase tracking-widest text-sm mb-3">
              Quiénes somos
            </p>
            <h2 className="font-heading font-extrabold text-4xl text-[var(--color-text)] mb-5 leading-tight">
              Más que una guardería —
              <span className="text-[var(--color-primary)]"> la segunda casa de tu hijo</span>
            </h2>
            <p className="font-body text-[var(--color-text-light)] text-lg leading-relaxed mb-4">
              En <strong>Dios Es Mi Refugio</strong> creemos que cada niño merece un lugar donde se sienta amado, seguro y feliz. Nuestro equipo es más que personal de cuidado — somos una familia que recibe a tu hijo con el corazón abierto.
            </p>
            <p className="font-body text-[var(--color-text-light)] text-lg leading-relaxed mb-8">
              Ubicados en el corazón de Obarrio, ofrecemos un ambiente limpio, organizado y con valores cristianos que acompaña el desarrollo de cada pequeño mientras tú trabajas con total tranquilidad.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-2.5"
                >
                  <FaCheckCircle className="text-[var(--color-secondary)] mt-0.5 flex-shrink-0" size={16} />
                  <span className="font-body text-[var(--color-text)] text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-body font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Agenda una visita
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
