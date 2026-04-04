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
        <Link to="/services" className="text-blue-600 hover:underline mt-4 inline-block">
          Return to Services
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={service.title} description={service.description} />

      {/* HERO SECTION */}
      <div className="relative bg-slate-900 text-white py-24 px-4 overflow-hidden">
        <img
          src={service.image}
          alt="bg"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-slate-300 mb-6 space-x-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/services" className="hover:text-white">Services</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-blue-400 font-medium">{service.title}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {service.title}
          </h1>

          <p className="text-lg text-slate-300 max-w-2xl">
            {service.description}
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* IMAGE + ABOUT */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <img
            src={service.image}
            alt={service.title}
            className="rounded-xl shadow-lg w-full h-[350px] object-cover"
          />

          <div>
            <h2 className="text-3xl font-bold mb-4">
              About {service.title}
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>

        {/* FEATURES SECTION */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10">
            Key Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-50 p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <Check className="text-blue-600 mb-3" />
                <p className="text-slate-700 font-medium">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Why Choose Us?</h2>
          <p className="text-slate-600 text-lg">
            We provide reliable and professional {service.title.toLowerCase()} with
            experienced staff, high-quality standards, and customer-focused service.
            Your satisfaction and safety are our top priorities.
          </p>
        </div>

        {/* CONDITIONAL SECTION (SPECIAL TOUCH) */}
        {service.slug === "shifting-services" && (
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-8">
              Our Shifting Process
            </h2>

            <div className="grid md:grid-cols-4 gap-6 text-center">
              {["Packing", "Loading", "Transport", "Unloading"].map((step, i) => (
                <div key={i} className="p-6 bg-white rounded-xl shadow">
                  <h3 className="font-bold text-lg mb-2">{step}</h3>
                  <p className="text-sm text-slate-500">
                    Efficient and secure {step.toLowerCase()} handled by professionals.
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA SECTION */}
        <div className="bg-blue-600 text-white text-center py-12 px-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Need {service.title}?
          </h2>
          <p className="mb-6 text-blue-100">
            Contact us today and get a customized solution for your needs.
          </p>

          <Button to="/contact" variant="secondary">
            Get a Quote
          </Button>
        </div>

      </div>
    </>
  );
};

export default ServiceDetailTemplate;