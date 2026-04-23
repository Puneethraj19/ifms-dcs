import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/services/FeatureCard';
import ImageWithFallback from '../components/services/ImageWithFallback';
import { Wrench, Users, Award } from 'lucide-react';

const SkilledHelpers = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-900 font-medium mb-2 text-sm uppercase">WELCOME TO IFMS FACILITY MANAGEMENT</p>
              <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Skilled & Unskilled<br />Helpers
              </h1>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Comprehensive staffing solutions for all your facility management needs. Trust us to deliver skilled experts or a flexible general labor workforce to keep your operations running smoothly.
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
                  src="https://images.pexels.com/photos/30592257/pexels-photo-30592257.jpeg"
                  alt="Skilled workers team"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skilled Helpers */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skilled Helpers</h2>
          <p className="text-gray-600 mb-12 leading-relaxed">
            Experienced professionals with verified certifications and years of practice.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Wrench}
              title="Specialized Technicians"
              description="Our trained technicians have expertise in electrical work, plumbing, HVAC systems, and other specialized maintenance tasks."
            />
            <FeatureCard
              icon={Users}
              title="Professional Support"
              description="We also support administration tasks, quality control, event staffing, and more as per business requirements."
            />
            <FeatureCard
              icon={Award}
              title="Hygiene-Certified Ops"
              description="All skilled helpers are certified in workplace safety, hygiene standards, and hold relevant certifications for their trade."
            />
          </div>
        </div>
      </section>

      {/* Unskilled Helpers */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Unskilled Helpers</h2>
          <p className="text-gray-600 mb-12 leading-relaxed">
            Dependable general labor and support staff for day-to-day facility operations and temporary needs.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Users}
              title="General Labor"
              description="Background-verified workers for loading, unloading, packing, assembly line operations, and supporting various operational needs."
            />
            <FeatureCard
              icon={Users}
              title="Facility Assistance"
              description="Support staff for reception, mail room management, office assistance, and general administrative and housekeeping help."
            />
            <FeatureCard
              icon={Wrench}
              title="Warehouse & Logistics"
              description="Trained staff for inventory management, warehouse organization, and logistics support to streamline your operations."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default SkilledHelpers;