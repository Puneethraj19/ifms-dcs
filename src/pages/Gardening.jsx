import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/services/FeatureCard';
import ImageWithFallback from '../components/services/ImageWithFallback';
import { Scissors, Leaf, Sprout, Check } from 'lucide-react';

const Gardening = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-900 font-medium mb-2 text-sm uppercase">WELCOME TO IFMS FACILITY MANAGEMENT</p>
              <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Gardening &<br />Landscaping
              </h1>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Professional outdoor maintenance and creative landscaping solutions tailored for commercial and residential spaces.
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
                  src="https://images.unsplash.com/photo-1679351817586-f9dcf1ecb7dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBnYXJkZW5lciUyMGxhbmRzY2FwaW5nJTIwcGxhbnRzfGVufDF8fHx8MTc3NjQ4OTAzMnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Indian gardener working"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Grounds Management */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Premium Grounds Management</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            From regular lawn maintenance to professional landscape design, IFMS ensures your green spaces are healthy, vibrant, and well-maintained throughout the year. We combine aesthetic expertise with sustainable practices.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Scissors}
              title="Lawn Mowing"
              description="Regular and precise lawn mowing services with professional equipment. We maintain the perfect grass height for a pristine and healthy lawn."
            />
            <FeatureCard
              icon={Leaf}
              title="Pruning & Trimming"
              description="Expert pruning and shaping of trees, shrubs, and hedges. Our certified arborists ensure proper plant health and aesthetic appeal."
            />
            <FeatureCard
              icon={Sprout}
              title="Fertilization"
              description="Customized fertilization programs using organic and eco-friendly products to ensure your plants, trees, and lawns remain lush and vibrant."
            />
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Industries Served</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We provide tailored landscaping solutions across various sectors, ensuring stunning outdoor spaces, enhancing aesthetic appeal, and maintaining healthy green environments.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-blue-900" />
                  </div>
                  <span className="text-gray-700">Corporate Offices & Business Parks</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-blue-900" />
                  </div>
                  <span className="text-gray-700">Residential Complexes & Gated Communities</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-blue-900" />
                  </div>
                  <span className="text-gray-700">Educational Institutions</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-blue-900" />
                  </div>
                  <span className="text-gray-700">Hospitality & Resorts</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-blue-900" />
                  </div>
                  <span className="text-gray-700">Healthcare Facilities</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-md">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1080"
                  alt="Corporate garden"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-md">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1659941838275-fd05b89d2a46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxJbmRpYW4lMjBnYXJkZW5lciUyMGxhbmRzY2FwaW5nJTIwcGxhbnRzfGVufDF8fHx8MTc3NjQ4OTAzMnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Garden path"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gardening;