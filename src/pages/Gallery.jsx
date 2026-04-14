import React from 'react';
import SEO from '../components/common/SEO';

const Gallery = () => {
  const images = [
    { src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop', tall: true },
    { src: 'https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=2070&auto=format&fit=crop' },
    { src: 'https://images.unsplash.com/photo-1416879598555-25e2e8e97dd8?q=80&w=2071&auto=format&fit=crop' },
    { src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop', tall: true },
    { src: 'https://images.unsplash.com/photo-1616824962253-ab051745db59?q=80&w=2070&auto=format&fit=crop' },
    { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop' },
    { src: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1974&auto=format&fit=crop' },
  ];

  return (
    <>
      <SEO title="Gallery" description="Explore IFMS work samples and service moments in a clean, modern gallery layout." />

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-black uppercase tracking-[0.32em] text-[#0F3B73]">Gallery</div>
          <h1 className="mt-4 text-4xl font-black text-slate-950 md:text-5xl">Our Work Gallery</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
            A visual snapshot of the environments, teams, and services we support across different operational settings.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F8FB] pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {images.map((image, index) => (
              <div
                key={image.src}
                className={`mb-6 overflow-hidden rounded-[1.5rem] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.16)] animate-fade-scale-in delay-${(index % 3 + 1) * 100}`}
              >
                <img
                  src={image.src}
                  alt={`Gallery item ${index + 1}`}
                  className={`${image.tall ? 'h-[360px]' : 'h-[240px]'} w-full object-cover transition duration-700 hover:scale-110`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#071b36_0%,#0d2c56_54%,#102d58_100%)] px-6 py-14 text-center text-white shadow-2xl shadow-slate-900/15 lg:px-12">
            <h2 className="text-3xl font-black md:text-5xl">Need Professional Facility Management</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              Our experts are ready to help you maintain and optimize your business spaces with a tailored service plan.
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

export default Gallery;
