import { FaWhatsapp, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--color-primary-dark)] text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 flex-shrink-0">
                <img
                  src="/logo.jpg"
                  alt="Logo"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </div>
              <div>
                <p className="font-heading font-bold text-lg leading-tight">Dios Es Mi Refugio</p>
                <p className="font-body text-white/60 text-xs">Guardería Infantil</p>
              </div>
            </div>
            <p className="font-body text-white/70 text-sm leading-relaxed">
              Un espacio seguro, limpio y lleno de amor para el cuidado y desarrollo de tu hijo en Obarrio, Panamá.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-[var(--color-accent)] mt-0.5 flex-shrink-0" size={14} />
                <span className="font-body text-white/70 text-sm">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhone className="text-[var(--color-accent)] flex-shrink-0" size={14} />
                <a href={`tel:${siteConfig.phone}`} className="font-body text-white/70 text-sm hover:text-white transition-colors">
                  {siteConfig.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FaWhatsapp className="text-[#25D366] flex-shrink-0" size={14} />
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-white/70 text-sm hover:text-white transition-colors"
                >
                  {siteConfig.whatsappNumber}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Navegación</h3>
            <ul className="space-y-2">
              {['#inicio', '#nosotros', '#servicios', '#opiniones', '#ubicacion', '#faq'].map((href) => {
                const labels = {
                  '#inicio': 'Inicio',
                  '#nosotros': 'Nosotros',
                  '#servicios': 'Servicios',
                  '#opiniones': 'Opiniones',
                  '#ubicacion': 'Ubicación',
                  '#faq': 'Preguntas frecuentes',
                }
                return (
                  <li key={href}>
                    <a href={href} className="font-body text-white/70 text-sm hover:text-white transition-colors">
                      {labels[href]}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="font-body text-white/50 text-xs">
            © {year} {siteConfig.name}. Todos los derechos reservados.
          </p>
          <p className="font-body text-white/50 text-xs">
            Desarrollado por{' '}
            <a
              href={siteConfig.axiom.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent)] hover:text-[var(--color-accent-dark)] transition-colors"
            >
              {siteConfig.axiom.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
