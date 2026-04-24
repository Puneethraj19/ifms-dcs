import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Globe2 } from 'lucide-react';
import { servicesData } from '../../data/servicesData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A2A52] text-white">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Logo */}
          <div className="space-y-4">
            <Link to="/">
              <img src="/logo.png" alt="IFMS Logo" className="h-10" />
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed">
              Professional facility management solutions across India.
            </p>

            <div className="flex space-x-3">
              <a className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-[#d4a017] hover:bg-[#d4a017] hover:text-black transition">
                <Globe2 size={16} />
              </a>
              <a className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-[#d4a017] hover:bg-[#d4a017] hover:text-black transition">
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#d4a017] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-slate-300 hover:text-[#d4a017] transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-[#d4a017] mb-4">
              Services
            </h3>
            <ul className="space-y-2 text-sm max-h-40 overflow-auto pr-1">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-300 hover:text-[#d4a017] transition"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[#d4a017] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex gap-2">
                <MapPin size={16} className="text-[#d4a017]" />
                <span>K R Puram, Bangalore</span>
              </li>
              <li className="flex gap-2">
                <Mail size={16} className="text-[#d4a017]" />
                <span className="truncate">
                  InternationalfacilityServices@gmail.com
                </span>
              </li>
              <li className="flex gap-2">
                <Globe size={16} className="text-[#d4a017]" />
                <span>ifmsfacilityservices.co.in</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center text-center gap-4">
          <p className="text-xs text-slate-400">
            &copy; {currentYear} International Facility Management Services. All Rights Reserved.
          </p>
          <div className="text-xs text-slate-400">
            POWERED BY <span className="text-[#d4a017] font-bold">DEV CREATIONS AND SOLUTIONS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 