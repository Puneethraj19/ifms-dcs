import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/services/FeatureCard';
import IndustryCardIcon from '../components/services/IndustryCardIcon';
import ImageWithFallback from '../components/services/ImageWithFallback';
import { Package, Truck, Shield, Building2, Home, Factory, Store } from 'lucide-react';

const ShiftingRelocation = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-900 font-medium mb-2 text-sm uppercase">WELCOME TO IFMS FACILITY MANAGEMENT</p>
              <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Shifting &<br />Relocation
              </h1>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Trusted and seamless office and home relocation services, with trained personnel ensuring your belongings reach their new location safely in real-time.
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
                  src="https://images.unsplash.com/photo-1713276720682-3bad65825bd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpbmclMjBib3hlcyUyMHJlbG9jYXRpb24lMjBwYWNraW5nJTIwSW5kaWF8ZW58MXx8fHwxNzc2NDg5MDQyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Relocation service"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Shifting Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Core Shifting Features</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Package}
              title="Professional Packing"
              description="Expert packing services using high-quality materials. Our trained staff ensures every item is securely packed and labeled for safe transportation."
            />
            <FeatureCard
              icon={Truck}
              title="Safe Transport"
              description="GPS-enabled vehicles with experienced drivers ensuring timely and safe delivery. Real-time tracking available for complete transparency."
            />
            <FeatureCard
              icon={Shield}
              title="Full Unpacking"
              description="Professional unpacking and assembly of furniture at your new location. We help you settle in quickly and efficiently."
            />
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Industries Served</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <IndustryCardIcon icon={Building2} title="Corporate Offices" />
            <IndustryCardIcon icon={Home} title="Residential" />
            <IndustryCardIcon icon={Factory} title="Manufacturing" />
            <IndustryCardIcon icon={Store} title="Healthcare" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShiftingRelocation;