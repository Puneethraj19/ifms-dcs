import { Link } from 'react-router-dom';

function ServiceCard({ title, description, image, slug }) {
  return (
    <Link to={`/services/${slug}`} className="block">
      <div className="group overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.16)] cursor-pointer">
        
        {/* IMAGE */}
        <div className="relative h-56 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-slate-200 flex items-center justify-center">
              <span className="text-slate-400">Image not available</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
        </div>

        {/* CONTENT */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-950 mb-2">
            {title}
          </h3>

          <p className="text-slate-500 mb-4 line-clamp-3">
            {description}
          </p>

          <span className="inline-flex items-center text-sm font-bold text-[#0F3B73] transition group-hover:gap-2">
            Learn more →
          </span>
        </div>

      </div>
    </Link>
  );
}

export default ServiceCard;