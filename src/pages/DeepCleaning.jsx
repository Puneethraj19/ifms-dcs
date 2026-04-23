import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/services/FeatureCard';
import ImageWithFallback from '../components/services/ImageWithFallback';
import { Sparkles, Trash2, Droplet } from 'lucide-react';

const DeepCleaning = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-900 font-medium mb-2 text-sm uppercase">WELCOME TO IFMS FACILITY MANAGEMENT</p>
              <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Deep Cleaning<br />Services
              </h1>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Comprehensive deep-level sanitization for your facility, carpets, and inventory using advanced industrial technologies and eco-friendly solutions.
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
                  src="https://images.unsplash.com/photo-1742535035610-c5865df05858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxJbmRpYW4lMjBpbmR1c3RyaWFsJTIwY2xlYW5pbmclMjB0ZWFtJTIwdW5pZm9ybXxlbnwxfHx8fDE3NzY0ODkwMzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Deep cleaning team"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Sanitization Tech */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-blue-900 font-medium mb-2 text-sm uppercase text-center">OUR PROCESS</p>
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Advanced Sanitization Tech</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            We combine state-of-the-art cleaning machinery with specialized cleaning expertise to deliver hospital-grade cleanliness. Our comprehensive approach ensures every surface, corner, and space is thoroughly sanitized.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Sparkles}
              title="Steam Cleaning"
              description="High-temperature dry steam technology that deep cleans and sanitizes surfaces without chemicals. Ideal for sensitive areas, removing stubborn stains and eliminating bacteria."
            />
            <FeatureCard
              icon={Trash2}
              title="Stain Removal"
              description="Professional stain treatment solutions that safely remove stubborn marks and spills from carpets, upholstery, and hard surfaces without damaging the material."
            />
            <FeatureCard
              icon={Droplet}
              title="Allergen Reduction"
              description="HEPA filtration systems combined with specialized cleaning methods to significantly reduce allergens, dust mites, and indoor air pollutants."
            />
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Industries Served</h2>
          <p className="text-gray-600 mb-8 leading-relaxed max-w-3xl">
            From luxury hospitality to clinical healthcare, our expert-level deep cleaning services cater to diverse sectors requiring the highest hygiene standards.
          </p>

          <div className="flex justify-end mb-8">
            <button className="text-blue-900 font-medium hover:underline flex items-center gap-2">
              View all sectors →
            </button>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1080"
                alt="Hospitality"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <h3 className="text-white font-semibold">Hospitality</h3>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1080"
                alt="Corporate"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <h3 className="text-white font-semibold">Corporate</h3>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1080"
                alt="Healthcare"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <h3 className="text-white font-semibold">Healthcare</h3>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.pexels.com/photos/29149082/pexels-photo-29149082.jpeg"
                alt="Fitness Centers"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <h3 className="text-white font-semibold">Fitness Centers</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DeepCleaning;