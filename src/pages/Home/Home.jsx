import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../../components/common/SEO';
import Button from '../../components/common/Button';
import ServiceCard from '../../components/ui/ServiceCard';
import { servicesData } from '../../data/servicesData';

const Home = () => {
  return (
    <>
      <SEO 
        title="Home" 
        description="Welcome to IFMS - Your trusted partner for premium facility management and comprehensive service solutions." 
      />
      
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
            alt="Office space" 
            className="w-full h-full object-cover opacity-30" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Premium Facility <br className="hidden md:block" />
              <span className="text-blue-500">Management Solutions</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              We provide professional, reliable, and scalable services tailored to maintain pristine environments for your home and business. Experience excellence with IFMS.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button to="/services" variant="primary" className="text-lg px-8 py-4">
                Explore Services
              </Button>
              <Button to="/contact" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-slate-900">
                Get a Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Our Featured Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Discover our comprehensive range of professional services designed to meet all your facility management needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button to="/services" variant="outline" className="group">
              View All Services
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" 
                alt="Professional team" 
                className="rounded-2xl shadow-2xl" 
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">Why Choose IFMS?</h2>
              <p className="text-lg text-slate-600 mb-8">
                We are committed to delivering exceptional quality and reliability in every service we provide. Our dedicated team ensures your complete satisfaction through rigorous standards and professional execution.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  'Professional and thoroughly vetted staff',
                  'Comprehensive service solutions under one roof',
                  'Flexible scheduling and tailored packages',
                  'Ensured quality and regular audits'
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-blue-600 mr-3 shrink-0" />
                    <span className="text-slate-700 font-medium text-lg">{item}</span>
                  </div>
                ))}
              </div>
              
              <Button to="/about" variant="primary">
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to transform your space?</h2>
          <p className="text-xl text-blue-100 mb-10">
            Contact us today for a custom quote tailored precisely to your requirements.
          </p>
          <Button to="/contact" variant="white" className="text-lg px-10 py-4 font-bold">
            Contact Us Now
          </Button>
        </div>
      </section>
    </>
  );
};

export default Home;
