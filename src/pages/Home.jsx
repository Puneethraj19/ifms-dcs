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
  const featuredServices = [
    {
      id: 'office-management',
      title: 'Office Management',
      slug: 'housekeeping',
      description: 'Structured office support that keeps workspaces organized, clean, and running smoothly every day.',
      image: servicesData.find((service) => service.slug === 'housekeeping')?.image,
    },
    {
      id: 'industrial-cleaning',
      title: 'Industrial Cleaning',
      slug: 'deep-cleaning',
      description: 'Heavy-duty cleaning solutions for industrial spaces that demand consistent hygiene and compliance.',
      image: servicesData.find((service) => service.slug === 'deep-cleaning')?.image,
    },
    {
      id: 'facility-maintenance',
      title: 'Facility Maintenance',
      slug: 'skilled-helpers',
      description: 'Reliable maintenance support to keep buildings, systems, and daily operations in top condition.',
      image: servicesData.find((service) => service.slug === 'skilled-helpers')?.image,
    },
  ];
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

      <section className="hero-fit relative isolate overflow-hidden text-white">
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_18%,rgba(243,190,64,0.22),transparent_32%),linear-gradient(108deg,rgba(3,18,38,0.95)_10%,rgba(7,36,74,0.88)_45%,rgba(4,28,59,0.72)_72%,rgba(5,23,46,0.78)_100%)]" />
          <div className="absolute -left-16 top-16 h-64 w-64 rounded-full bg-[#D5AF37]/22 blur-3xl animate-float-slow" />
          <div className="absolute bottom-4 right-4 h-80 w-80 rounded-full bg-sky-300/12 blur-3xl animate-float-slow" />
        </div>

        <div className="relative mx-auto h-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-grid flex h-full flex-col justify-center gap-8 py-4 lg:gap-10 lg:py-6">
            <div className="animate-fade-scale-in max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D5AF37]/40 bg-[#D5AF37]/12 px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#F4D06F]">
                <span className="h-2 w-2 rounded-full bg-[#D5AF37]" />
                Trusted Wroldwide
              </div>

              <h1 className="hero-title mt-5 max-w-3xl text-4xl font-black leading-[1.03] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[3.8rem]">
                International
                <span className="block text-[#F4D06F]">Facility</span>
                <span className="block text-[#F4D06F]">Management</span>
                Services
              </h1>

              <p className="hero-copy mt-4 max-w-2xl text-base leading-7 text-slate-100/90 md:text-lg">
                IFMS provides trusted manpower, maintenance, housekeeping, and operational support for modern facilities that require consistency every day.
              </p>

              <div className="hero-pills mt-5 flex flex-wrap gap-3">
                {['Housekeeping', 'Maintenance', 'Manpower', 'Deep Cleaning'].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/90"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="hero-actions mt-7 flex flex-col gap-4 sm:flex-row">
                <Button
                  to="/services"
                  variant="white"
                  className="rounded-full px-8 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-black/20"
                >
                  Explore Services
                </Button>
                <Button
                  to="/contact"
                  variant="outline"
                  className="rounded-full border-white/30 px-8 py-3.5 text-base font-bold text-white hover:bg-white/10"
                >
                  Get A Consultation
                </Button>
              </div>

            </div>

            <div className="hero-bottom-info mt-2 grid gap-5 rounded-2xl border border-white/15 bg-slate-950/20 px-5 py-4 backdrop-blur-sm sm:grid-cols-3 sm:items-center sm:justify-between lg:mt-0">
              {stats.map((stat) => (
                <div key={`${stat.label}-bottom`} className="flex items-center justify-center gap-4 sm:justify-start">
                  <stat.icon className="h-7 w-7 text-[#D4A017]" />
                  <div className="text-base font-black uppercase tracking-[0.08em] text-slate-200">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-10 lg:py-10 ">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl animate-fade-scale-in">
              <div className="text-xs font-black uppercase tracking-[0.32em] text-slate-500">Our excellence</div>
              <h2 className="mt-3 max-w-xl text-4xl font-black leading-tight text-slate-950 md:text-5xl">
                Comprehensive Facility Solutions
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
                Tailored management strategies designed to optimize workspace efficiency, cleanliness, and confidence across every site.
              </p>
            </div>

            <Link to="/services" className="inline-flex items-center gap-2 self-start text-sm font-black uppercase tracking-[0.22em] text-[#0F3B73] transition hover:text-[#D5AF37] md:self-auto">
              See All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredServices.map((service, index) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className={`group overflow-hidden rounded-[1.8rem] border border-slate-100 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_16px_50px_rgba(15,23,42,0.16)] animate-fade-scale-in delay-${(index + 1) * 100}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 p-2 text-[#0F3B73] shadow-lg">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                </div>
                <div className="p-5">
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

      <section className="bg-[#F6F8FB] min-h-[calc(100svh-88px)] overflow-hidden py-8 lg:h-[calc(100svh-88px)] lg:py-0">
        <div className="mx-auto grid h-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:gap-12">
          <div className="relative animate-fade-scale-in">
            <div className="overflow-hidden rounded-[2.4rem] shadow-2xl shadow-slate-300/60">
              <img
                src="/performance-photo.jpg.png"
                alt="Facility excellence"
                className="h-[clamp(340px,58vh,620px)] w-full object-cover"
              />
            </div>
            <div className="glass-panel absolute bottom-6 left-6 max-w-sm rounded-[1.5rem] border border-white/40 p-5 shadow-xl lg:bottom-7 lg:left-7">
              <div className="text-[10px] font-black uppercase tracking-[0.28em] text-[#D5AF37]">Facility excellence</div>
              <h3 className="mt-2 text-xl font-black text-slate-950 lg:text-2xl">Transforming Environments</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 lg:mt-3">
                Our integrated approach blends human expertise and consistent standards to create dependable work environments.
              </p>
            </div>
          </div>

          <div className="flex h-full flex-col justify-center pt-0">
            <div className="text-xs font-black uppercase tracking-[0.32em] text-red-500">Our impact</div>
            <h2 className="mt-3 text-4xl font-black leading-tight text-slate-950 md:text-5xl">
              Our Performance Insights
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
              Trusted by businesses that need clean execution, dependable staffing, and precise facility support.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
              {[
                { icon: History, value: '15+', label: 'Years Experience' },
                { icon: Users, value: '500+', label: 'Skilled Staff' },
                { icon: Building2, value: '200+', label: 'Properties Managed' },
                { icon: HeartHandshake, value: '1000+', label: 'Clients Served' },
                { icon: Headphones, value: '24/7', label: 'Support' },
                { icon: Star, value: '98%', label: 'Client Satisfaction' },
              ].map((stat) => (
                <div key={stat.label} className="group rounded-[1.5rem] border border-slate-100 bg-white p-5 text-center shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl lg:p-6">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-50 text-[#0F3B73] transition group-hover:bg-[#0F3B73] group-hover:text-white lg:h-12 lg:w-12">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-2xl font-black text-slate-950 lg:mt-5">{stat.value}</div>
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
