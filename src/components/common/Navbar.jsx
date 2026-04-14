import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
  ];

  const isActive = (path) => {
    return path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/70 bg-white/90 py-2 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <div className="border-2 border-[#d4a017] p-1 bg-white">
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1">
                    <div className="w-6 h-6 rounded-full border-2 border-blue-600 flex items-center justify-center">
                      <div className="w-3 h-3 bg-red-500 transform rotate-45"></div>
                    </div>
                    <span className="text-3xl font-bold text-[#1e293b] tracking-tighter">iFMS</span>
                  </div>
                  <div className="bg-[#1e293b] text-white text-[6px] px-1 py-0.5 leading-tight text-center uppercase tracking-widest font-semibold">
                    International Facility Management<br />Services
                  </div>
                </div>
              </div>
            </Link>
          </div>
          
          {/* Centered Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-12 absolute left-1/2 transform -translate-x-1/2">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-slate-100 hover:text-blue-900 ${
                  isActive(link.path) ? 'bg-[#0F3B73] text-white shadow-md hover:bg-[#0F3B73] hover:text-white' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Contact Us Button */}
          <div className="hidden lg:block">
            <Link 
              to="/contact" 
              className="bg-[#d4a017] text-[#1e293b] px-8 py-3 rounded-full font-bold text-lg shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#c49010]"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-blue-900 focus:outline-none"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute w-full border-t border-slate-100 bg-white/98 shadow-lg backdrop-blur-xl animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-4 pb-8 space-y-4 text-center">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-4 text-xl font-medium ${
                  isActive(link.path)
                    ? 'text-white bg-[#0F3B73] rounded-2xl'
                    : 'text-slate-600 hover:text-blue-900 hover:bg-slate-50 rounded-2xl'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="block rounded-2xl bg-[#d4a017] px-5 py-4 text-xl font-bold text-[#1e293b]"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
