import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Loader from '../components/ui/Loader';

// Service pages (no lazy needed for now)
import Housekeeping from "../pages/Housekeeping";
import PantryServices from "../pages/PantryServices";
import Gardening from "../pages/Gardening";
import DailyWageWorkers from "../pages/DailyWageWorkers";
import PestControl from "../pages/PestControl";
import ShiftingRelocation from "../pages/ShiftingRelocation";
import DeepCleaning from "../pages/DeepCleaning";
import SkilledHelpers from "../pages/SkilledHelpers";
import UnskilledHelpers from "../pages/UnskilledHelpers";

// Lazy pages
const Home = lazy(() => import('../pages/Home'));
const Services = lazy(() => import('../pages/Services'));
const Gallery = lazy(() => import('../pages/Gallery'));
const About = lazy(() => import('../pages/About'));
const Contact = lazy(() => import('../pages/Contact'));

import useScrollToTop from '../hooks/useScrollToTop';

const AppRoutes = () => {
  useScrollToTop();

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>

          {/* Main pages */}
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />

          {/*  Service pages (FIXED PATHS) */}
          <Route path="services/housekeeping" element={<Housekeeping />} />
          <Route path="services/pantry-services" element={<PantryServices />} />
          <Route path="services/gardening" element={<Gardening />} />
          <Route path="services/daily-wage-workers" element={<DailyWageWorkers />} />
          <Route path="services/pest-control" element={<PestControl />} />
          <Route path="services/shifting-relocation" element={<ShiftingRelocation />} />
          <Route path="services/deep-cleaning" element={<DeepCleaning />} />
          <Route path="services/skilled-helpers" element={<SkilledHelpers />} />
          <Route path="services/unskilled-helpers" element={<UnskilledHelpers />} />

          {/* Other pages */}
          <Route path="gallery" element={<Gallery />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="py-20 text-center">
                <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
              </div>
            }
          />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;