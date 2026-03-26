import { Mountain, Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Mountain className="w-8 h-8 text-emerald-500" />
              <span className="text-2xl font-semibold">WildTravel</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Tu compañero de aventuras en la naturaleza. Descubre, explora y conecta 
              con los paisajes más hermosos del mundo.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">Destinos</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">Experiencias</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">Galería</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg mb-4">Contacto</h3>
            <ul className="space-y-2 text-gray-400">
              <li>info@wildtravel.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Adventure Lane</li>
              <li>Mountain City, MC 12345</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 WildTravel. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
