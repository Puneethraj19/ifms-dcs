import React from 'react';
import SEO from '../../components/common/SEO';

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1416879598555-25e2e8e97dd8?q=80&w=2071&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1616824962253-ab051745db59?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
  ];

  return (
    <>
      <SEO title="Gallery" description="View our past work and professional service executions in our gallery." />
      
      <div className="bg-slate-900 py-16 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Work Gallery</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">See the quality of our work firsthand through these moments captured on the job.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div key={i} className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
              <img 
                src={img} 
                alt={`Gallery image ${i + 1}`} 
                className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Gallery;
