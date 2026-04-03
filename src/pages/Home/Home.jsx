import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Users, Building2, ShieldCheck, Factory, Wrench, History, HeartHandshake, Headphones, Star } from 'lucide-react';
import SEO from '../../components/common/SEO';
import Button from '../../components/common/Button';
import ServiceCard from '../../components/ui/ServiceCard';
import HomeServiceCard from '../../components/ui/HomeServiceCard';
import { servicesData } from '../../data/servicesData';

const Home = () => {
  return (
    <>
      <SEO
        title="Home"
        description="Welcome to IFMS - Your trusted partner for premium facility management and comprehensive service solutions."
      />

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden min-h-[757px] h-[757px] flex items-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover opacity-50"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
              alt="Office space" 
              className="w-full h-full object-cover" 
            />
          </video>
          {/* Solid on left, fading out by 50% */}
          <div 
            className="absolute inset-0 z-1" 
            style={{
              background: 'linear-gradient(to right, rgba(0, 51, 102, 0.9) 0%, rgba(0, 51, 102, 0.8) 30%, rgba(0, 51, 102, 0) 50%, transparent 100%)'
            }}
          ></div>
        </div>
        
        <div className="relative z-10 max-w-[1280px] px-6 md:px-20 mt-[-40px]">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-[#D5AF37]/15 backdrop-blur-sm px-3 py-1 rounded-full border border-[#D5AF37]/30 mb-8">
              <span className="w-2 h-2 bg-[#D5AF37] rounded-full"></span>
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-[#D5AF37]">TRUSTED WORLDWIDE</span>
            </div>

            <h1 className="text-6xl md:text-[71.7px] font-extrabold tracking-[-1.8px] mb-8 leading-[72px] drop-shadow-lg text-white font-['Manrope'] max-w-[672px]">
              International <br />
              <span className="text-[#D5AF37]">Facility Management</span> Services
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl leading-relaxed">
              Reliable manpower and facility solutions for offices, industries, <br className="hidden md:block" />
              apartments and commercial spaces. Elevating your environment with <br className="hidden md:block" />
              excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-24">
              <Button to="/services" variant="white" className="text-base px-10 py-4 font-bold border-none">
                View Services
              </Button>
              <Button to="/contact" variant="outline" className="text-base px-10 py-4 border-slate-500 text-white font-bold hover:bg-white/10 transition-all">
                Contact Us
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Stats Banner - 800x112 Hug as per screenshot */}
        <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center">
          <div className="max-w-[800px] w-full px-16 py-8 flex items-center justify-between">
            {/* Stat Item 1 */}
            <div className="flex items-center gap-4">
              <div className="text-[#D5AF37]">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white leading-none">15+</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#D5AF37]/80 mt-1">Years Experience</span>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="h-10 w-px bg-white/10 hidden md:block"></div>
            
            {/* Stat Item 2 */}
            <div className="flex items-center gap-4">
              <div className="text-[#D5AF37]">
                <Users className="w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white leading-none">500+</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#D5AF37]/80 mt-1">Skilled Staff</span>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="h-10 w-px bg-white/10 hidden md:block"></div>
            
            {/* Stat Item 3 */}
            <div className="flex items-center gap-4">
              <div className="text-[#D5AF37]">
                <Building2 className="w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white leading-none">200+</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#D5AF37]/80 mt-1">Properties Managed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section - Redesigned as 'Excellence' section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="text-slate-500 font-black text-xs uppercase tracking-[0.25em] mb-4">
                OUR EXCELLENCE
              </div>
              <h2 className="text-[48px] font-[800] text-[#0F172A] mb-6 leading-[48px] font-['Manrope'] max-w-[554px]">
                Comprehensive Facility Solutions
              </h2>
              <p className="text-lg text-slate-500 max-w-xl leading-relaxed">
                Tailored management strategies designed to optimize your <br />
                workspace efficiency and security.
              </p>
            </div>
            
            <div className="flex shrink-0">
              <Link to="/services" className="inline-flex items-center text-slate-900 font-black text-sm uppercase tracking-widest hover:text-blue-600 transition-colors group">
                See All Services
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <HomeServiceCard 
              title="Office Management"
              description="Complete administration and upkeep of corporate environments to ensure maximum productivity."
              icon={Building2}
              slug="housekeeping"
            />
            <HomeServiceCard 
              title="Industrial Cleaning"
              description="Specialized heavy-duty cleaning and sanitation services for manufacturing units and warehouses."
              icon={Factory}
              slug="deep-cleaning"
            />
            <HomeServiceCard 
              title="Security Services"
              description="24/7 elite security personnel and smart surveillance systems to protect your vital assets."
              icon={ShieldCheck}
              slug="pest-control"
            />
            <HomeServiceCard 
              title="Facility Maintenance"
              description="Preventive maintenance and rapid repair services for electrical, plumbing, and HVAC systems."
              icon={Wrench}
              slug="skilled-helpers"
            />
          </div>
        </div>
      </section>

      {/* Our Impact Section - Performance Insights */}
      <section className="pt-[60px] pb-[96px] bg-[#F8FAFC] overflow-hidden">
        <div className="max-w-[1435px] mx-auto px-6 md:pl-[118px] md:pr-[121px]">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Left: Image with Glass Overlay */}
            <div className="lg:w-1/2 relative group">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                <img 
                  src="/performance-photo.jpg.png" 
                  alt="Industrial Professional" 
                  className="w-full h-[640px] object-cover"
                />
              </div>
              
              {/* Glassmorphism Overlay Card */}
              <div className="absolute bottom-10 left-10 right-10 bg-white/80 backdrop-blur-xl p-10 rounded-[2rem] border border-white/40 shadow-xl max-w-[440px]">
                <div className="text-[#D5AF37] font-black text-[10px] uppercase tracking-[0.3em] mb-3">
                  FACILITY EXCELLENCE
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">
                  Transforming Environments
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  Our integrated approach combines advanced technology with human expertise to deliver unparalleled facility standards.
                </p>
              </div>
            </div>

            {/* Right: Insights & Stats Grid - 566px as per screenshot */}
            <div className="lg:max-w-[566px] w-full pt-4">
              <div className="mb-12">
                <div className="text-red-500 font-black text-xs uppercase tracking-[0.25em] mb-4">
                  OUR IMPACT
                </div>
                <h2 className="text-[48px] font-[800] text-[#0F172A] mb-8 leading-[48px] font-['Manrope']">
                  Our Performance <br /> Insights
                </h2>
                <p className="text-lg text-slate-500 leading-relaxed font-medium">
                  Trusted by hundreds of businesses for reliable facility <br />
                  management services. Our numbers speak for our <br />
                  commitment to excellence.
                </p>
              </div>

              {/* Stats Grid - 3x2 with White Cards and Tinted Icons */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { icon: History, val: "15+", label: "Years Experience", bg: "bg-[#F1F5F9]", ic: "text-slate-600" },
                  { icon: Users, val: "500+", label: "Skilled Staff", bg: "bg-[#FEF2F2]", ic: "text-red-500" },
                  { icon: Building2, val: "200+", label: "Properties Managed", bg: "bg-[#F0F9FF]", ic: "text-blue-500" },
                  { icon: HeartHandshake, val: "1000+", label: "Clients Served", bg: "bg-[#F1F5F9]", ic: "text-blue-900" },
                  { icon: Headphones, val: "24/7", label: "Support", bg: "bg-[#FEF2F2]", ic: "text-red-500" },
                  { icon: Star, val: "98%", label: "Client Satisfaction", bg: "bg-[#F0FDFA]", ic: "text-teal-600" },
                ].map((stat, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-50 flex flex-col items-center text-center group hover:shadow-xl transition-all duration-500 shadow-sm">
                    <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                      <stat.icon className={`w-6 h-6 ${stat.ic}`} />
                    </div>
                    <div className="text-2xl font-black text-slate-900 mb-2 leading-none">{stat.val}</div>
                    <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>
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
