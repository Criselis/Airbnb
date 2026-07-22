import Link from "next/link";
import Icon from "@/components/icons/Icon";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-12">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
            Asistencia
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Centro de ayuda
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Información de seguridad
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Opciones de cancelación
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
            Comunidad
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Airbnb.org
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Contra la discriminación
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
            Anfitrión
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Anfitriona en Airbnb
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Ofrecer una experiencia
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
            Airbnb
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Sala de prensa
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Empleo
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>© 2026 Airbnb, Inc.</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Privacidad</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Términos</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Mapa del sitio</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1 hover:text-gray-900 transition-colors cursor-pointer">
              <Icon name="sparkles" size={14} />
              Español
            </span>
            <span className="flex items-center gap-1 hover:text-gray-900 transition-colors cursor-pointer">
              $ USD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}