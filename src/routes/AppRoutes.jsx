import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Loader from '../components/ui/Loader';

// Lazy pages
const Home = lazy(() => import('../pages/Home/Home'));
const Services = lazy(() => import('../pages/Services/Services'));
const Gallery = lazy(() => import('../pages/Gallery/Gallery'));
const About = lazy(() => import('../pages/About/About'));
const Contact = lazy(() => import('../pages/Contact/Contact'));
const ServiceDetailTemplate = lazy(() => import('../components/templates/ServiceDetailTemplate'));

import useScrollToTop from '../hooks/useScrollToTop';

const AppRoutes = () => {
  useScrollToTop();
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetailTemplate />} />

          <Route path="gallery" element={<Gallery />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          {/* Fallback route */}
          <Route path="*" element={<div className="py-20 text-center"><h1 className="text-3xl font-bold">404 - Page Not Found</h1></div>} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
