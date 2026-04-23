import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/services/FeatureCard';
import IndustryCardIcon from '../components/services/IndustryCardIcon';
import ImageWithFallback from '../components/services/ImageWithFallback';
import { Shield, Bug, Rat, Utensils, Building2, Factory, Home } from 'lucide-react';

const PestControl = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1709532393131-f4c49ee45cb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBwZXN0JTIwY29udHJvbCUyMHRlY2huaWNpYW4lMjBzcHJheWluZ3xlbnwxfHx8fDE3NzY0ODY2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Indian pest control technician"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-blue-900 font-medium mb-2 text-sm uppercase">WELCOME TO IFMS FACILITY MANAGEMENT</p>
              <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Pest Control Services
              </h1>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Ecological evaluation and prevention solutions tailored for residential, commercial, and industrial properties. We provide comprehensive pest management using safe and effective methods.
              </p>
              <div className="flex gap-4">
                <Link to="/contact" className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-medium inline-block">
                  Explore Services
                </Link>
                <Link to="/contact" className="border-2 border-gray-300 hover:border-blue-900 text-gray-900 px-8 py-3 rounded-lg font-medium inline-block">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Specialized Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Our Specialized Features</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Shield}
              title="Eco-friendly Chemicals"
              description="We use environmentally safe and approved chemicals that are effective against pests while being safe for humans and pets."
            />
            <FeatureCard
              icon={Bug}
              title="Termite Control"
              description="Comprehensive termite inspection, prevention, and elimination services using advanced baiting systems and treatment methods."
            />
            <FeatureCard
              icon={Rat}
              title="Rodent Management"
              description="Strategic rodent control programs including trapping, baiting, and exclusion techniques to prevent future infestations."
            />
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Industries Served</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            Providing comprehensive pest management across various sectors, ensuring clean, safe, and pest-free environments.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <IndustryCardIcon icon={Utensils} title="Food Service" />
            <IndustryCardIcon icon={Building2} title="Hospitality" />
            <IndustryCardIcon icon={Factory} title="Manufacturing" />
            <IndustryCardIcon icon={Home} title="Healthcare" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PestControl;