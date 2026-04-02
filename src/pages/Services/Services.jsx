import React from 'react';
import SEO from '../../components/common/SEO';
import ServiceCard from '../../components/ui/ServiceCard';
import { servicesData } from '../../data/servicesData';

const Services = () => {
  return (
    <>
      <SEO 
        title="Our Services" 
        description="Explore our comprehensive range of facility management and professional services including housekeeping, pest control, gardening, and more." 
      />
      
      <div className="bg-slate-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            We offer a wide array of professional services designed to keep your premises in perfect condition. Choose from our specialized solutions below.
          </p>
        </div>
      </div>

      <div className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
