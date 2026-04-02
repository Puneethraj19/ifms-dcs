import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Globe2 } from 'lucide-react';
import { servicesData } from '../../data/servicesData';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#002b5b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Logo and About Section */}
          <div className="space-y-6">
            <Link to="/" className="inline-block bg-white p-2 border-2 border-[#d4a017]">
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
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-[#1e293b] rounded-full text-[#d4a017] hover:bg-[#d4a017] hover:text-[#1e293b] transition-all duration-300">
                <Globe2 className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-[#1e293b] rounded-full text-[#d4a017] hover:bg-[#d4a017] hover:text-[#1e293b] transition-all duration-300">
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
              {['About Us', 'Contact Us', 'All Services', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'All Services' ? '/services' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-slate-300 hover:text-[#d4a017] transition-colors duration-300"
                  >
                    {item}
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
            <ul className="space-y-4">
              {[
                'Corporate Maintenance',
                'Hospitality Services',
                'Security Management',
                'Eco-Cleaning Solutions'
              ].map((service) => (
                <li key={service}>
                  <Link 
                    to="/services"
                    className="text-slate-300 hover:text-[#d4a017] transition-colors duration-300"
                  >
                    {service}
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
      
      <div className="border-t border-slate-700/50">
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
