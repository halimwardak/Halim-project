import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'services' | 'doctors' | 'blog') => void;
  currentPage: 'home' | 'services' | 'doctors' | 'blog';
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (page: 'home' | 'services' | 'doctors' | 'blog') => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  const isActive = (page: string) => currentPage === page ? 'text-blue-600 font-semibold' : 'text-gray-600';

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition"
          >
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <span className="text-xl font-semibold text-gray-900">VitalFlow</span>
          </button>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick('home')}
              className={`hover:text-blue-600 transition ${isActive('home')}`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('services')}
              className={`hover:text-blue-600 transition ${isActive('services')}`}
            >
              Services
            </button>
            <button
              onClick={() => handleNavClick('doctors')}
              className={`hover:text-blue-600 transition ${isActive('doctors')}`}
            >
              Doctors
            </button>
            <button
              onClick={() => handleNavClick('blog')}
              className={`hover:text-blue-600 transition ${isActive('blog')}`}
            >
              Blog
            </button>
          </nav>

          <div className="hidden md:block">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Contact
            </button>
          </div>

          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => handleNavClick('home')}
                className={`text-left hover:text-blue-600 transition ${isActive('home')}`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('services')}
                className={`text-left hover:text-blue-600 transition ${isActive('services')}`}
              >
                Services
              </button>
              <button
                onClick={() => handleNavClick('doctors')}
                className={`text-left hover:text-blue-600 transition ${isActive('doctors')}`}
              >
                Doctors
              </button>
              <button
                onClick={() => handleNavClick('blog')}
                className={`text-left hover:text-blue-600 transition ${isActive('blog')}`}
              >
                Blog
              </button>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full text-left">
                Contact
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
