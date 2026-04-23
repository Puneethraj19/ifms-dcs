import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import { servicesData } from '../data/servicesData';

const Services = () => {
  return (
    <>
      <SEO
        title="Our Services"
        description="Browse all IFMS service offerings including housekeeping, pantry services, gardening, shifting, deep cleaning, helpers, and pest control."
      />

      <section className="bg-[#F6F8FB] py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:items-center">
          <div className="animate-fade-scale-in">
            <div className="text-xs font-black uppercase tracking-[0.32em] text-[#0F3B73]">Our services</div>
            <h1 className="mt-4 max-w-2xl text-4xl font-black leading-tight text-slate-950 md:text-5xl">
              Our International Facility Management Services
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
              Comprehensive, professional, and reliable support for maintenance, cleaning, manpower, and operational needs across modern spaces.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {['All Services', 'Residential', 'Commercial', 'Specialized'].map((pill, index) => (
                <span
                  key={pill}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold ${index === 0 ? 'border-[#0F3B73] bg-[#0F3B73] text-white' : 'border-slate-200 bg-white text-slate-600'}`}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-scale-in delay-200">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-slate-300/60">
              <img
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop"
                alt="Modern facility interior"
                className="h-[280px] w-full object-cover transition duration-700 hover:scale-[1.05] sm:h-[320px]"
              />
            </div>
            <div className="glass-panel absolute -bottom-6 left-6 max-w-sm rounded-[1.5rem] border border-white/40 p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[#0F3B73] p-3 text-white">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-950">9 Service Types</div>
                  <div className="text-xs text-slate-500">One consistent design language</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] pb-20 pt-6 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className={`group overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.16)] animate-fade-scale-in delay-${(index % 3 + 1) * 100}`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.24em] text-[#0F3B73] shadow-lg">
                    Service
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">{service.description}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0F3B73] transition group-hover:gap-3">
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#071b36_0%,#0d2c56_54%,#102d58_100%)] px-6 py-14 text-center text-white shadow-2xl shadow-slate-900/15 lg:px-12">
            <h2 className="text-3xl font-black md:text-5xl">Need a Custom Service Plan?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              We tailor our facility management services to your operational requirements, timeline, and scale.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#D5AF37] px-7 py-3.5 text-sm font-black text-slate-950 transition hover:bg-[#c9a22f]"
              >
                Contact our team
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-black text-white transition hover:bg-white/10"
              >
                About IFMS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
