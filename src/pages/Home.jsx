import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Headphones,
  HeartHandshake,
  History,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import Button from '../components/common/Button';
import { servicesData } from '../data/servicesData';

const Home = () => {
  const featuredServices = servicesData.slice(0, 3);
  const testimonials = [
    {
      quote: 'IFMS cleaned up a complex office operation without making it feel disruptive. The team is disciplined and reliable.',
      name: 'Rajesh K',
      role: 'Operations Manager',
    },
    {
      quote: 'We moved from reactive support to a structured facility model. The improvement in daily operations was immediate.',
      name: 'Sarah Will',
      role: 'Facility Lead',
    },
    {
      quote: 'The service quality is consistent across housekeeping, helpers, and maintenance. That is the difference here.',
      name: 'Arjun Mehra',
      role: 'Project Head',
    },
  ];

  const stats = [
    { icon: ShieldCheck, value: '15+', label: 'Years Experience' },
    { icon: Users, value: '500+', label: 'Skilled Staff' },
    { icon: Building2, value: '200+', label: 'Properties Managed' },
  ];

  return (
    <>
      <SEO
        title="Home"
        description="IFMS delivers premium facility management, housekeeping, manpower, and maintenance services for modern workplaces."
      />

      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
            alt="Modern office"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,36,74,0.96)_0%,rgba(7,36,74,0.88)_36%,rgba(7,36,74,0.55)_58%,rgba(7,36,74,0.35)_100%)]" />
          <div className="absolute -left-20 top-14 h-72 w-72 rounded-full bg-[#D5AF37]/20 blur-3xl animate-float-slow" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl animate-float-slow" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24 sm:px-6 lg:px-8">
          <div className="animate-fade-scale-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D5AF37]/30 bg-[#D5AF37]/12 px-4 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#F4D06F]">
              <span className="h-2 w-2 rounded-full bg-[#D5AF37]" />
              Trusted worldwide
            </div>

            <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[1.02] tracking-tight text-white drop-shadow-xl md:text-7xl">
              International
              <span className="block text-[#D5AF37]">Facility Management</span>
              Services
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 md:text-lg">
              Comprehensive, professional, and reliable solutions for maintenance, facility, and operational support. We keep your environment efficient and polished.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {['All Services', 'Residential', 'Commercial', 'Specialized'].map((pill, index) => (
                <span
                  key={pill}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${index === 0 ? 'border-[#D5AF37] bg-[#D5AF37] text-slate-950' : 'border-white/15 bg-white/5 text-white/90 hover:bg-white/10'}`}
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                to="/services"
                variant="white"
                className="rounded-full px-7 py-3.5 font-bold text-slate-950 shadow-lg shadow-black/15"
              >
                View Services
              </Button>
              <Button
                to="/contact"
                variant="outline"
                className="rounded-full border-white/20 px-7 py-3.5 font-bold text-white hover:bg-white/10"
              >
                Contact Us
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-scale-in delay-200 lg:pl-6">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/25">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2070&auto=format&fit=crop"
                alt="Office interior"
                className="h-[350px] w-full object-cover transition duration-700 hover:scale-[1.04]"
              />
            </div>

            <div className="glass-panel absolute -bottom-7 left-5 right-5 grid grid-cols-3 gap-3 rounded-[1.75rem] border border-white/25 p-4 text-slate-900 shadow-2xl animate-rise-in sm:left-8 sm:right-8">
              {stats.map((stat, index) => (
                <div key={stat.label} className={`${index < 2 ? 'border-r border-slate-200/80 pr-3' : ''} flex flex-col items-center text-center`}>
                  <stat.icon className="h-5 w-5 text-[#0F3B73]" />
                  <div className="mt-2 text-2xl font-black text-slate-900">{stat.value}</div>
                  <div className="mt-1 text-[9px] font-black uppercase tracking-[0.24em] text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl animate-fade-scale-in">
              <div className="text-xs font-black uppercase tracking-[0.32em] text-slate-500">Our excellence</div>
              <h2 className="mt-4 max-w-xl text-4xl font-black leading-tight text-slate-950 md:text-5xl">
                Comprehensive Facility Solutions
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
                Tailored management strategies designed to optimize workspace efficiency, cleanliness, and confidence across every site.
              </p>
            </div>

            <Link to="/services" className="inline-flex items-center gap-2 self-start text-sm font-black uppercase tracking-[0.22em] text-[#0F3B73] transition hover:text-[#D5AF37] md:self-auto">
              See All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {featuredServices.map((service, index) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className={`group overflow-hidden rounded-[1.8rem] border border-slate-100 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_16px_50px_rgba(15,23,42,0.16)] animate-fade-scale-in delay-${(index + 1) * 100}`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 p-2 text-[#0F3B73] shadow-lg">
                    <CheckCircle2 className="h-4 w-4" />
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

      <section className="bg-[#F6F8FB] py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="relative animate-fade-scale-in">
            <div className="overflow-hidden rounded-[2.4rem] shadow-2xl shadow-slate-300/60">
              <img
                src="/performance-photo.jpg.png"
                alt="Facility excellence"
                className="h-[660px] w-full object-cover"
              />
            </div>
            <div className="glass-panel absolute bottom-7 left-7 max-w-sm rounded-[1.5rem] border border-white/40 p-6 shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.28em] text-[#D5AF37]">Facility excellence</div>
              <h3 className="mt-2 text-2xl font-black text-slate-950">Transforming Environments</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Our integrated approach blends human expertise and consistent standards to create dependable work environments.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <div className="text-xs font-black uppercase tracking-[0.32em] text-red-500">Our impact</div>
            <h2 className="mt-4 text-4xl font-black leading-tight text-slate-950 md:text-5xl">
              Our Performance Insights
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
              Trusted by businesses that need clean execution, dependable staffing, and precise facility support.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-3">
              {[
                { icon: History, value: '15+', label: 'Years Experience' },
                { icon: Users, value: '500+', label: 'Skilled Staff' },
                { icon: Building2, value: '200+', label: 'Properties Managed' },
                { icon: HeartHandshake, value: '1000+', label: 'Clients Served' },
                { icon: Headphones, value: '24/7', label: 'Support' },
                { icon: Star, value: '98%', label: 'Client Satisfaction' },
              ].map((stat) => (
                <div key={stat.label} className="group rounded-[1.5rem] border border-slate-100 bg-white p-6 text-center shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-[#0F3B73] transition group-hover:bg-[#0F3B73] group-hover:text-white">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-5 text-2xl font-black text-slate-950">{stat.value}</div>
                  <div className="mt-2 text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="text-xs font-black uppercase tracking-[0.32em] text-[#D5AF37]">Client success</div>
            <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">Trusted by Industry Leaders</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-[1.5rem] border border-slate-100 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex gap-1 text-[#D5AF37]">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-600">“{testimonial.quote}”</p>
                <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-950">{testimonial.name}</div>
                    <div className="text-xs text-slate-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#071b36_0%,#0d2c56_54%,#102d58_100%)] px-6 py-14 text-center text-white shadow-2xl shadow-slate-900/15 lg:px-12">
            <h2 className="mx-auto max-w-3xl text-3xl font-black leading-tight md:text-5xl">
              Ready to Transform Your Workplace Management?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              Partner with IFMS for reliable, efficient, and professional facility solutions tailored to your business.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Button to="/contact" variant="primary" className="rounded-full bg-[#D5AF37] px-7 py-3.5 font-bold text-slate-950 hover:bg-[#c9a22f]">
                Contact our team
              </Button>
              <Button to="/services" variant="outline" className="rounded-full border-white/20 px-7 py-3.5 font-bold text-white hover:bg-white/10">
                Speak to an Expert
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
