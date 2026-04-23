import React from 'react';
import { Link } from 'react-router-dom';

const HomeServiceCard = ({ title, description, icon: Icon, slug }) => {
  return (
    <Link 
      to={`/services/${slug}`}
      className="group flex h-full flex-col rounded-[2rem] border border-slate-100 bg-white p-8 shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.16)]"
    >
      {/* Icon Box */}
      <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100/80 transition-colors duration-500 group-hover:bg-[#0F3B73]">
        <Icon className="w-6 h-6 text-slate-600 group-hover:text-white transition-colors duration-500" />
      </div>

      <div className="flex-grow">
        <h3 className="mb-4 text-xl font-bold text-slate-950 transition-colors duration-500 group-hover:text-[#0F3B73]">
          {title}
        </h3>
        <p className="mb-8 leading-relaxed text-slate-500">
          {description}
        </p>
      </div>

      {/* Subtle Bottom Divider */}
      <div className="h-1 w-12 bg-slate-100 transition-all duration-500 group-hover:w-full group-hover:bg-[#0F3B73]/20"></div>
    </Link>
  );
};

export default HomeServiceCard;
