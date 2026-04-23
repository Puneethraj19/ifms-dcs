import React from 'react';
import { Award, ShieldCheck, Users } from 'lucide-react';
import SEO from '../components/common/SEO';

const About = () => {
  const strengths = [
    {
      icon: Users,
      title: 'Professional Staff',
      text: 'Highly trained experts dedicated to maintaining your infrastructure with precision.',
    },
    {
      icon: ShieldCheck,
      title: 'Reliable Manpower',
      text: 'Scalable workforce solutions that adapt to daily operations and project needs.',
    },
    {
      icon: Award,
      title: '24/7 Support',
      text: 'Round-the-clock coordination and responsive service when timing matters most.',
    },
  ];

  return (
    <>
      <SEO title="About Us" description="Learn about IFMS, our service approach, mission, and why clients trust our facility management team." />

      <section className="relative overflow-hidden bg-[#0F3B73] text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2070&auto=format&fit=crop"
            alt="Glass building"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,36,74,0.92)_0%,rgba(7,36,74,0.78)_100%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24 animate-fade-scale-in">
          <div className="text-xs font-black uppercase tracking-[0.32em] text-[#F4D06F]">Our heritage</div>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">Elevating Facility Excellence</h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-200 md:text-lg">
            International Facility Management Services (IFMS) provides gold-standard solutions for modern infrastructure, with a focus on consistency, quality, and trust.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8 lg:items-center">
          <div className="animate-fade-scale-in">
            <div className="inline-flex rounded-full bg-[#D5AF37]/12 px-4 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#0F3B73]">
              Company overview
            </div>
            <h2 className="mt-5 text-3xl font-black text-slate-950 md:text-4xl">Our Story</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-500">
              Founded on integrity and operational excellence, IFMS has grown into a dependable partner for comprehensive building management and manpower support.
            </p>
            <div className="mt-6 border-l-4 border-[#D5AF37] bg-white p-5 text-sm leading-7 text-slate-600 shadow-sm">
              We specialize in creating seamless, efficient, and sustainable environments for commercial, industrial, and residential sectors.
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white shadow-2xl shadow-slate-300/60 animate-fade-scale-in delay-200">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop"
              alt="Team meeting"
              className="h-[340px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-8 lg:py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-[1.75rem] border border-slate-100 bg-white p-8 shadow-sm animate-fade-scale-in">
            <div className="text-xs font-black uppercase tracking-[0.28em] text-[#0F3B73]">Mission</div>
            <h3 className="mt-4 text-2xl font-black text-slate-950">Our Mission</h3>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              To provide consistent, high-quality, and scalable facility management solutions that exceed client expectations.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-slate-100 bg-white p-8 shadow-sm animate-fade-scale-in delay-200">
            <div className="text-xs font-black uppercase tracking-[0.28em] text-[#0F3B73]">Vision</div>
            <h3 className="mt-4 text-2xl font-black text-slate-950">Our Vision</h3>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              To be the benchmark for integrated facility services through dependable operations, sustainable practices, and measurable value.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-slate-950 md:text-4xl">Why Choose IFMS?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
            We combine industry expertise with a personalized approach to deliver services that exceed expectations.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {strengths.map((item) => (
              <div key={item.title} className="rounded-[1.5rem] border border-slate-100 bg-white p-8 shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-[#0F3B73]">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-black uppercase tracking-[0.32em] text-[#D5AF37]">Our clients</div>
          <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">Trusted by Leading Companies</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {['IFB Automotive', 'NTEX', 'Lorven Enterprises', 'Sree Traders'].map((client) => (
              <div key={client} className="flex items-center justify-center rounded-[1.2rem] border border-slate-100 bg-white px-4 py-8 text-lg font-black text-slate-700 shadow-sm">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#071b36_0%,#0d2c56_54%,#102d58_100%)] px-6 py-14 text-center text-white shadow-2xl shadow-slate-900/15 lg:px-12">
            <h2 className="text-3xl font-black md:text-5xl">Ready to Optimize your Facility?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              Get in touch with our team for a customized management plan tailored to your operational needs.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a href="/contact" className="inline-flex items-center justify-center rounded-full bg-[#D5AF37] px-7 py-3.5 text-sm font-black text-slate-950 transition hover:bg-[#c9a22f]">Contact our team</a>
              <a href="/services" className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-black text-white transition hover:bg-white/10">View Services</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
