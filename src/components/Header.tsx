import React from 'react';
import { Menu, X, MapPin, Phone, Mail } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'rooms', label: 'Rooms' },
    { id: 'about', label: 'About' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'booking', label: 'Book Now' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top bar with contact info */}
      <div className="bg-amber-900 text-white py-2 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-xs lg:text-sm">
          <div className="flex items-center space-x-2 lg:space-x-6">
            <div className="flex items-center space-x-1 lg:space-x-2">
              <MapPin size={16} />
              <span className="hidden xl:inline">Nelspruit, Mpumalanga, South Africa</span>
              <span className="xl:hidden">Nelspruit, MP</span>
            </div>
            <div className="flex items-center space-x-1 lg:space-x-2">
              <Phone size={16} />
              <span>+27 13 123 4567</span>
            </div>
          </div>
          <div className="flex items-center space-x-1 lg:space-x-2">
            <Mail size={16} />
            <span>info@emoyenilodge.co.za</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-2 lg:py-4">
          {/* Logo */}
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <img 
              src="https://imgur.com/4sGF0FG.jpg" 
              alt="Emoyeni Lodge" 
              className="h-8 sm:h-10 lg:h-12 w-auto"
            />
          </button>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`font-medium transition-colors hover:text-amber-700 text-sm xl:text-base px-2 py-1 ${
                  currentPage === item.id ? 'text-amber-700 border-b-2 border-amber-700' : 'text-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} className="sm:w-6 sm:h-6" /> : <Menu size={20} className="sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200 bg-white">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-3 px-4 font-medium transition-colors hover:text-amber-700 hover:bg-amber-50 ${
                  currentPage === item.id ? 'text-amber-700' : 'text-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;