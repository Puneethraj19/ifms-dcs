import React from 'react';
import SEO from '../../components/common/SEO';
import { Target, Shield, Users } from 'lucide-react';

const About = () => {
  return (
    <>
      <SEO title="About Us" description="Learn more about IFMS, our mission, vision, and the core values that drive our daily operations." />
      
      <div className="bg-slate-900 py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About IFMS</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">Dedicated to excellence in facility management and premium service delivery.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Our Story</h2>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              Founded on the principles of trust, quality, and rigorous professional standards, IFMS has grown to become a leading provider in facility management and comprehensive labor services. 
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We understand that maintaining a pristine environment is crucial for productivity and peace of mind. That's why we meticulously vet our staff and constantly refine our processes to deliver unparalleled service to our residential and commercial clients.
            </p>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" 
              alt="Our Team" 
              className="rounded-2xl shadow-xl w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8 bg-blue-50 rounded-2xl">
            <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-3">Our Mission</h3>
            <p className="text-slate-600">To provide consistent, high-quality, and scalable facility management solutions that exceed client expectations.</p>
          </div>
          <div className="p-8 bg-blue-50 rounded-2xl">
            <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-3">Core Values</h3>
            <p className="text-slate-600">Integrity, reliability, and an unwavering commitment to safety and excellence in every task we undertake.</p>
          </div>
          <div className="p-8 bg-blue-50 rounded-2xl">
            <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-3">Our Team</h3>
            <p className="text-slate-600">A diverse group of highly trained professionals dedicated to executing their roles with precision and care.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
