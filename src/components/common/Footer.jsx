import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Globe2 } from 'lucide-react';
import { servicesData } from '../../data/servicesData';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#0A2A52] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Logo and About Section */}
          <div className="space-y-6">
            <Link to="/" className="inline-block rounded-xl bg-white p-2 border border-[#d4a017] shadow-lg shadow-black/10">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1">
                  <div className="w-5 h-5 rounded-full border-2 border-blue-600 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 bg-red-500 transform rotate-45"></div>
                  </div>
                  <span className="text-2xl font-bold text-[#1e293b] tracking-tighter">iFMS</span>
                </div>
                <div className="bg-[#1e293b] text-white text-[5px] px-1 py-0.5 leading-tight text-center uppercase tracking-widest font-semibold">
                  International Facility Management<br />Services
                </div>
              </div>
            </Link>
            <p className="text-slate-300 text-base leading-relaxed max-w-xs">
              Setting the standard in professional facility management solutions across India. Reliable, Efficient, and Innovative.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/8 text-[#d4a017] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d4a017] hover:text-[#1e293b]">
                <Globe2 className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/8 text-[#d4a017] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d4a017] hover:text-[#1e293b]">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-[#d4a017] mb-8">
              Quick Links
            </h3>
            <ul className="space-y-4">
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
                    className="text-slate-300 hover:text-[#d4a017] transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold text-[#d4a017] mb-8">
              Services
            </h3>
            <ul className="space-y-4 max-h-64 overflow-auto pr-2">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-300 transition-colors duration-300 hover:text-[#d4a017]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-[#d4a017] mb-8">
              Contact Info
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-slate-300">
                <MapPin className="h-5 w-5 text-[#d4a017] shrink-0 mt-1" />
                <span className="text-sm">K R Puram, Bangalore - 560036</span>
              </li>
              <li className="flex items-center gap-4 text-slate-300">
                <Mail className="h-5 w-5 text-[#d4a017] shrink-0" />
                <span className="text-sm truncate">InternationalfacilityServices@gmail.com</span>
              </li>
              <li className="flex items-center gap-4 text-slate-300">
                <Globe className="h-5 w-5 text-[#d4a017] shrink-0" />
                <span className="text-sm">www.ifmsfacilityservices.co.in</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
      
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
