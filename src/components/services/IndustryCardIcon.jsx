import React from 'react';

const IndustryCardIcon = ({ icon: Icon, title }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-3 mx-auto">
        <Icon className="w-6 h-6 text-blue-900" />
      </div>
      <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
    </div>
  );
};

export default IndustryCardIcon;