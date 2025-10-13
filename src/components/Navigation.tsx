import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  isScrolled: boolean;
}

export default function Navigation({ isScrolled }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = ['Home', 'About', 'Gallery', 'Tickets', 'Contact'];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0D1725]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold tracking-wider">
            <span className="text-[#C49543]">MOTION</span>
            <span className="text-[#830012]">IME</span>
            <span className="text-white"> FEST</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-semibold uppercase tracking-wider hover:text-[#C49543] transition-colors duration-300"
              >
                {item}
              </a>
            ))}
            <button className="bg-[#830012] hover:bg-[#C49543] px-6 py-2 rounded-full font-semibold uppercase text-sm transition-all duration-300 transform hover:scale-105">
              Get Tickets
            </button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-sm font-semibold uppercase tracking-wider hover:text-[#C49543] transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full bg-[#830012] hover:bg-[#C49543] px-6 py-2 rounded-full font-semibold uppercase text-sm transition-all duration-300">
              Get Tickets
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
