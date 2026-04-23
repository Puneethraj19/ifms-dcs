import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, Globe } from 'lucide-react';
import SEO from '../components/common/SEO';
import Button from '../components/common/Button';
import { servicesData } from '../data/servicesData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Thank you for reaching out! We will get back to you shortly.');
  };

  return (
    <>
      <SEO title="Contact Us" description="Contact IFMS to discuss facility management needs, staffing, and custom service requirements." />

      <section className="relative overflow-hidden bg-[#0F3B73] text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366412874-3415097a27e7?q=80&w=2070&auto=format&fit=crop"
            alt="Office windows"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,36,74,0.92)_0%,rgba(7,36,74,0.82)_100%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24 animate-fade-scale-in">
          <div className="text-xs font-black uppercase tracking-[0.32em] text-[#F4D06F]">Get in touch</div>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">Contact Us</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-200 md:text-lg">
            Providing world-class facility management services with a commitment to excellence and integrity.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
          <div className="space-y-5 animate-fade-scale-in">
            <div className="inline-flex rounded-full bg-[#D5AF37]/12 px-4 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#0F3B73]">
              Let’s discuss your project
            </div>
            <h2 className="text-3xl font-black text-slate-950 md:text-4xl">We are ready to help</h2>
            <p className="max-w-xl text-base leading-8 text-slate-500">
              Reach out to us through any of the channels below for quotes, staffing inquiries, or service support.
            </p>

            {[
              { icon: MapPin, title: 'Our Address', text: 'No 44, 3rd Floor, K R Puram, Bengaluru - 560036' },
              { icon: Mail, title: 'Email Us', text: 'InternationalfacilityServices@gmail.com' },
              { icon: Globe, title: 'Website', text: 'www.ifmsfacilityservices.co.in' },
              { icon: Phone, title: 'Contact Us', text: '+91 8540977168' },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.3rem] border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-slate-50 p-3 text-[#0F3B73]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-950">{item.title}</div>
                    <div className="mt-1 text-sm leading-6 text-slate-500">{item.text}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.10)] animate-fade-scale-in delay-200 lg:p-8">
            <h3 className="text-2xl font-black text-slate-950">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0F3B73] focus:ring-2 focus:ring-[#0F3B73]/10"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0F3B73] focus:ring-2 focus:ring-[#0F3B73]/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0F3B73] focus:ring-2 focus:ring-[#0F3B73]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Service Required</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0F3B73] focus:ring-2 focus:ring-[#0F3B73]/10"
                >
                  <option value="">Select a service</option>
                  {servicesData.map((service) => (
                    <option key={service.id} value={service.slug}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Your Message</label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your requirements..."
                  className="w-full resize-none rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0F3B73] focus:ring-2 focus:ring-[#0F3B73]/10"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full rounded-full bg-[#0F3B73] px-6 py-3.5 font-bold text-white hover:bg-[#0a2f59]">
                Send Inquiry
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.10)]">
            <iframe
              title="IFMS location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.615%2C12.96%2C77.675%2C13.03&layer=mapnik&marker=12.985%2C77.645"
              className="h-[420px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
