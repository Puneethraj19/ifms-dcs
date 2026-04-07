import { Link } from 'react-router-dom';

function ServiceCard({ title, description, image, slug }) {
  return (
    <Link to={`/services/${slug}`} className="block">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 hover:scale-[1.02] cursor-pointer">
        
        {/* IMAGE */}
        <div className="h-48 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-slate-200 flex items-center justify-center">
              <span className="text-slate-400">Image not available</span>
            </div>
          )}
        </div>

        {/* CONTENT */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            {title}
          </h3>

          <p className="text-slate-600 mb-4 line-clamp-3">
            {description}
          </p>

          {/* OPTIONAL: keep this or remove */}
          <span className="inline-flex items-center text-blue-600 font-semibold">
            Learn more →
          </span>
        </div>

      </div>
    </Link>
  );
}

export default ServiceCard;