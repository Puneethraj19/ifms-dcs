import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/services/FeatureCard';
import IndustryCardIcon from '../components/services/IndustryCardIcon';
import ImageWithFallback from '../components/services/ImageWithFallback';
import { PackageCheck, Sparkles, Utensils, Users, Building2, Factory, School, Building } from 'lucide-react';

const PantryServices = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-900 font-medium mb-2 text-sm uppercase">WELCOME TO IFMS FACILITY MANAGEMENT</p>
              <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Pantry<br />Services
              </h1>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Professional pantry management and supply services for offices and institutions. We ensure your team always has access to fresh refreshments and a well-stocked pantry.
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
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1768967637650-0662c670f6b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBwYW50cnklMjBraXRjaGVuJTIwc3RhZmYlMjB3b3JrcGxhY2V8ZW58MXx8fHwxNzc2NDg2NjIxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Indian pantry staff"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Service */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-blue-900 font-medium mb-2 text-sm uppercase">WHO WE ARE</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-8">About the Service</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                At IFMS, we believe that a well-managed pantry is the key to a productive workplace. Our Pantry Services are tailored to provide a hassle-free solution to office refreshment management systems.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                From professional cleaners trained in hospitality to well-stocked pantry supplies, software, equipment and more, our employees ensure excellent pantry operations.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We understand how pantry services can boost employee morale, allowing our team to focus on delivering exceptional productivity and quality in every aspect of your office environment.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1556910096-6f5e72db6803?q=80&w=1080"
                alt="Modern office pantry"
                className="w-full h-full object-cover min-h-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Key Features</h2>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <FeatureCard
              icon={PackageCheck}
              title="Inventory Management"
              description="End-to-end management of pantry resources. Monitor supplies, track usage patterns, and receive timely restocking alerts to prevent shortages."
            />
            <FeatureCard
              icon={Sparkles}
              title="Hygiene Standards"
              description="Strict adherence to FSSAI standards and safety protocols. Our staff maintains the highest levels of cleanliness and food safety."
            />
            <FeatureCard
              icon={Utensils}
              title="Supply Tracking"
              description="Smart tracking and management using digital tracking tools for all pantry supplies with real-time reporting and analytics."
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Users}
              title="Professional Staff"
              description="Experienced and well-trained pantry staff who understand hospitality and provide friendly service to all employees."
            />
            <FeatureCard
              icon={Utensils}
              title="Menu Rotation"
              description="Diverse and rotating menu options to keep your team energized. We offer customizable menus based on preferences and dietary requirements."
            />
            <FeatureCard
              icon={Building}
              title="Eco-Friendly Ops"
              description="Environment-conscious operations with sustainable practices, reducing waste and promoting eco-friendly pantry solutions."
            />
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Industries Served</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <IndustryCardIcon icon={Building2} title="Corporate Offices" />
            <IndustryCardIcon icon={Factory} title="Manufacturing" />
            <IndustryCardIcon icon={School} title="IT Hubs" />
            <IndustryCardIcon icon={Building} title="Healthcare" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PantryServices;