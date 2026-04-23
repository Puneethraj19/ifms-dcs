import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/services/FeatureCard';
import ImageWithFallback from '../components/services/ImageWithFallback';
import { Sparkles, Shield, Wind } from 'lucide-react';

const Housekeeping = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-900 font-medium mb-2 text-sm uppercase">WELCOME TO IFMS FACILITY MANAGEMENT</p>
              <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Housekeeping<br />Services
              </h1>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Professional and reliable housekeeping solutions for every need. We ensure your facilities are always clean, safe, and welcoming.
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
                  src="https://images.pexels.com/photos/4008522/pexels-photo-4008522.jpeg"
                  alt="Indian housekeeping staff"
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

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                At IFMS, we believe that a well-maintained environment is the key to productivity and well-being. Our housekeeping services are meticulously designed to ensure that your facilities are clean, organized, and presentable at all times.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We employ trained professionals who are equipped with the latest cleaning technologies and environmentally friendly products. From daily maintenance to specialized deep cleaning, our comprehensive services cover all your facility management needs.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-md">
                <ImageWithFallback
                  src="https://images.pexels.com/photos/4239125/pexels-photo-4239125.jpeg"
                  alt="Housekeeping service 1"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-md">
                <ImageWithFallback
                  src="https://images.pexels.com/photos/10557495/pexels-photo-10557495.jpeg"
                  alt="Housekeeping service 2"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Key Features</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Sparkles}
              title="Deep Vacuuming"
              description="Advanced vacuum cleaning systems that remove dust, allergens, and dirt from all surfaces, ensuring a healthier environment for everyone."
            />
            <FeatureCard
              icon={Shield}
              title="Hospital Grade Sanitization"
              description="Medical-grade sanitization protocols that eliminate 99.9% of germs and bacteria, providing the highest level of hygiene."
            />
            <FeatureCard
              icon={Wind}
              title="Window Cleaning"
              description="Professional window cleaning services that leave your glass surfaces spotless and streak-free, enhancing natural light and views."
            />
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Industries Served</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1080"
                alt="Corporate Offices"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <h3 className="text-white text-xl font-semibold">Corporate Offices</h3>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=1080"
                alt="Industrial Sites"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <h3 className="text-white text-xl font-semibold">Industrial Sites</h3>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1674821770946-4f774b1907d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjByZXNpZGVudGlhbCUyMGJ1aWxkaW5nJTIwYXBhcnRtZW50fGVufDF8fHx8MTc3NjQ4OTA0M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Residential Units"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <h3 className="text-white text-xl font-semibold">Residential Units</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Housekeeping;