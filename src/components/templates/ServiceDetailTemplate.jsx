import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Check } from 'lucide-react';
import SEO from '../common/SEO';
import Button from '../common/Button';
import { servicesData } from '../../data/servicesData';

const ServiceDetailTemplate = ({ slug: slugProp }) => {
  const { slug: slugParam } = useParams();
  const slug = slugProp || slugParam;
  const service = servicesData.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Service not found</h2>
        <Link to="/services" className="text-blue-600 hover:underline mt-4 inline-block">Return to Services</Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={service.title} description={service.description} />
      
      {/* Breadcrumb Header */}
      <div className="bg-slate-900 pt-16 pb-24 px-4 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={service.image} alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center text-sm text-slate-300 mb-6 space-x-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-blue-400 font-medium">{service.title}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{service.title}</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-16 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover min-h-[400px]" />
          </div>
          <div className="lg:w-1/2 p-8 lg:p-12 border-l border-slate-100 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">About {service.title}</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {service.description}
            </p>
            
            <h3 className="text-xl font-bold text-slate-800 mb-4">Key Features</h3>
            <ul className="space-y-3 mb-10">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-center text-slate-600">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 shrink-0">
                    <Check className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-lg">{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-auto pt-8 border-t border-slate-100">
              <Button to="/contact" variant="primary" className="w-full sm:w-auto">
                Request {service.title} Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceDetailTemplate;
