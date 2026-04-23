// import React from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { ChevronRight, Check, BadgeCheck, ArrowRight } from 'lucide-react';
// import SEO from '../common/SEO';
// import Button from '../common/Button';
// import { servicesData } from '../../data/servicesData';

// const ServiceDetailTemplate = ({ slug: slugProp }) => {
//   const { slug: slugParam } = useParams();
//   const slug = slugProp || slugParam;

//   const service = servicesData.find(s => s.slug === slug);

//   if (!service) {
//     return (
//       <div className="py-20 text-center">
//         <h2 className="text-2xl font-bold text-slate-800">Service not found</h2>
//         <Link to="/services" className="text-blue-600 hover:underline mt-4 inline-block">
//           Return to Services
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <>
//       <SEO title={service.title} description={service.description} />

//       <div className="relative bg-slate-950 text-white py-24 px-4 overflow-hidden">
//         <img
//           src={service.image}
//           alt="bg"
//           className="absolute inset-0 w-full h-full object-cover opacity-25"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/35"></div>

//         <div className="relative z-10 max-w-7xl mx-auto">
//           <div className="flex items-center text-sm text-slate-300 mb-6 space-x-2">
//             <Link to="/" className="hover:text-white">Home</Link>
//             <ChevronRight className="w-4 h-4" />
//             <Link to="/services" className="hover:text-white">Services</Link>
//             <ChevronRight className="w-4 h-4" />
//             <span className="text-blue-400 font-medium">{service.title}</span>
//           </div>

//           <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200 mb-6">
//             <BadgeCheck className="h-4 w-4" />
//             Service Detail
//           </div>

//           <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-4xl leading-tight">
//             {service.title}
//           </h1>

//           <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
//             {service.description}
//           </p>

//           <div className="mt-10 grid gap-4 sm:grid-cols-3 max-w-3xl">
//             {[
//               { label: 'Key Features', value: `${service.features.length}` },
//               { label: 'Industries Served', value: `${service.industriesServed?.length || 0}` },
//               { label: 'Support', value: 'Tailored' },
//             ].map((item) => (
//               <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
//                 <div className="text-2xl font-bold text-white">{item.value}</div>
//                 <div className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-300">{item.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 py-16">
//         <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
//           <img
//             src={service.image}
//             alt={service.title}
//             className="rounded-3xl shadow-lg w-full h-[360px] object-cover"
//           />

//           <div>
//             <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600 mb-4">About the service</p>
//             <h2 className="text-3xl font-bold mb-4 text-slate-900">
//               About {service.title}
//             </h2>
//             <p className="text-slate-600 text-lg leading-relaxed mb-6">
//               {service.overview || service.description}
//             </p>
//             <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6">
//               <p className="text-slate-700 leading-relaxed">
//                 Our approach is built around dependable execution, clear communication, and a consistent service standard that matches the needs of each site.
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="mb-20">
//           <h2 className="text-3xl font-bold text-center mb-4 text-slate-900">
//             Key Features
//           </h2>
//           <p className="text-slate-500 text-center max-w-2xl mx-auto mb-10">
//             Each service is delivered through a structured process so the quality stays consistent across every location.
//           </p>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {service.features.map((feature, index) => (
//               <div
//                 key={index}
//                 className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition"
//               >
//                 <Check className="text-blue-600 mb-3" />
//                 <p className="text-slate-700 font-medium">{feature}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="mb-20">
//           <h2 className="text-3xl font-bold text-center mb-4 text-slate-900">Industries Served</h2>
//           <p className="text-slate-500 text-center max-w-2xl mx-auto mb-10">
//             The same service model can be adapted across different environments and operational needs.
//           </p>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//             {(service.industriesServed || []).map((industry) => (
//               <div key={industry} className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-6 text-center font-medium text-slate-700">
//                 {industry}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="bg-blue-600 text-white text-center py-12 px-6 rounded-3xl">
//           <h2 className="text-2xl md:text-3xl font-bold mb-4">
//             Need a tailored {service.title} plan?
//           </h2>
//           <p className="mb-6 text-blue-100">
//             Contact us today and we will build a solution around your site, timeline, and staffing needs.
//           </p>

//           <Button to="/contact" variant="secondary">
//             Get a Quote
//           </Button>
//           <Link to="/services" className="mt-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
//             Back to all services
//             <ArrowRight className="h-4 w-4" />
//           </Link>
//         </div>

//       </div>
//     </>
//   );
// };

// export default ServiceDetailTemplate;