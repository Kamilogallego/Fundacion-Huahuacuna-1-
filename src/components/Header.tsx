import { useState } from 'react';
import { Menu, X, Heart, UserCircle } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export function Header({ onNavigate, currentSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'programas', label: 'Programas' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'voluntariado', label: 'Voluntariado' },
    { id: 'noticias', label: 'Noticias' },
    { id: 'impacto', label: 'Impacto' },
    { id: 'eventos', label: 'Eventos' },
    { id: 'contacto', label: 'Contacto' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Name */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center">
              <Heart className="w-7 h-7 text-white fill-white" />
            </div>
            <div className="hidden sm:block">
              <div className="text-gray-900" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                Fundación Huahuacuna
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`transition-colors ${
                  currentSection === link.id
                    ? 'text-amber-600'
                    : 'text-gray-700 hover:text-amber-600'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              onClick={() => onNavigate('contacto')}
              className="bg-amber-500 hover:bg-amber-600 text-white"
            >
              Donar
            </Button>
            <Button
              onClick={() => onNavigate('programas')}
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              Apadrinar
            </Button>
            <Button
              onClick={() => onNavigate('login')}
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              <UserCircle className="w-4 h-4 mr-2" />
              Iniciar Sesión
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-amber-600"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 transition-colors ${
                  currentSection === link.id
                    ? 'text-amber-600'
                    : 'text-gray-700'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 space-y-3 border-t border-gray-200">
              <Button
                onClick={() => {
                  onNavigate('contacto');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white"
              >
                Donar
              </Button>
              <Button
                onClick={() => {
                  onNavigate('programas');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                Apadrinar
              </Button>
              <Button
                onClick={() => {
                  onNavigate('login');
                  setMobileMenuOpen(false);
                }}
                variant="outline"
                className="w-full border-gray-300 text-gray-700"
              >
                <UserCircle className="w-4 h-4 mr-2" />
                Iniciar Sesión
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
