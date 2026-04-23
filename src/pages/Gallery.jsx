import React from 'react';
import SEO from '../components/common/SEO';

const Gallery = () => {
  const images = [
  {
    src: 'https://images.pexels.com/photos/24596048/pexels-photo-24596048.jpeg',
    tall: true
  },
  {
    src: 'https://images.pexels.com/photos/14431051/pexels-photo-14431051.jpeg'
  },
  {
    src: 'https://images.pexels.com/photos/18111488/pexels-photo-18111488.jpeg'
  },
  {
    src: 'https://images.pexels.com/photos/15548650/pexels-photo-15548650.png',
    tall: true
  },
  {
    src: 'https://images.pexels.com/photos/30179842/pexels-photo-30179842.jpeg'
  },
  {
    src: 'https://images.pexels.com/photos/11015459/pexels-photo-11015459.jpeg'
  },
  {
    src: 'https://images.pexels.com/photos/36830579/pexels-photo-36830579.jpeg'
  },
  {
    src: 'https://images.pexels.com/photos/25533396/pexels-photo-25533396.jpeg',
    tall: true
  },
  {
    src: 'https://images.pexels.com/photos/8961034/pexels-photo-8961034.jpeg'
  }
];
  return (
    <>
      <SEO
        title="Gallery"
        description="Explore IFMS work samples and service moments across India."
      />

      {/* Header */}
      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-black uppercase tracking-[0.32em] text-[#0F3B73]">
            Gallery
          </div>
          <h1 className="mt-4 text-4xl font-black text-slate-950 md:text-5xl">
            Our Work Across India
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
            Real glimpses of our workforce in action — from housekeeping to
            facility management across multiple locations.
          </p>
        </div>
      </section>

      {/* Image Grid */}
      <section className="bg-[#F6F8FB] pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {images.map((image, index) => (
              <div
                key={index}
                className="mb-6 overflow-hidden rounded-[1.5rem] bg-white shadow transition duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={image.src}
                  alt={`Gallery item ${index + 1}`}
                  className={`${
                    image.tall ? 'h-[360px]' : 'h-[240px]'
                  } w-full object-cover transition duration-700 hover:scale-110`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#071b36_0%,#0d2c56_54%,#102d58_100%)] px-6 py-14 text-center text-white shadow-2xl">
            <h2 className="text-3xl font-black md:text-5xl">
              Need Professional Facility Management?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              Our trained workforce is ready to support your operations anywhere in India.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="/contact"
                className="rounded-full bg-[#D5AF37] px-7 py-3.5 text-sm font-black text-slate-950 hover:bg-[#c9a22f]"
              >
                Contact our team
              </a>
              <a
                href="/services"
                className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-black text-white hover:bg-white/10"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
