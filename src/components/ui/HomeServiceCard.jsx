import React from 'react';
import { Link } from 'react-router-dom';

const HomeServiceCard = ({ title, description, icon: Icon, slug }) => {
  return (
    <Link 
      to={`/services/${slug}`}
      className="group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col h-full"
    >
      {/* Icon Box */}
      <div className="w-14 h-14 bg-slate-100/80 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 transition-colors duration-500">
        <Icon className="w-6 h-6 text-slate-600 group-hover:text-white transition-colors duration-500" />
      </div>

      <div className="flex-grow">
        <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-500">
          {title}
        </h3>
        <p className="text-slate-500 leading-relaxed mb-8">
          {description}
        </p>
      </div>

      {/* Subtle Bottom Divider */}
      <div className="w-12 h-1 bg-slate-100 group-hover:w-full group-hover:bg-blue-600/20 transition-all duration-500"></div>
    </Link>
  );
};

export default HomeServiceCard;
