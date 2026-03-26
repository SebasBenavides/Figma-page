import { Mountain, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Mountain className="w-8 h-8 text-emerald-600" />
            <span className="text-xl font-semibold text-gray-900">WildTravel</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#destinos" className="text-gray-700 hover:text-emerald-600 transition-colors">
              Destinos
            </a>
            <a href="#experiencias" className="text-gray-700 hover:text-emerald-600 transition-colors">
              Experiencias
            </a>
            <a href="#galeria" className="text-gray-700 hover:text-emerald-600 transition-colors">
              Galería
            </a>
            <a href="#contacto" className="text-gray-700 hover:text-emerald-600 transition-colors">
              Contacto
            </a>
            <button className="px-6 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors">
              Explorar
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-4">
              <a href="#destinos" className="text-gray-700 hover:text-emerald-600 transition-colors">
                Destinos
              </a>
              <a href="#experiencias" className="text-gray-700 hover:text-emerald-600 transition-colors">
                Experiencias
              </a>
              <a href="#galeria" className="text-gray-700 hover:text-emerald-600 transition-colors">
                Galería
              </a>
              <a href="#contacto" className="text-gray-700 hover:text-emerald-600 transition-colors">
                Contacto
              </a>
              <button className="px-6 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors">
                Explorar
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
