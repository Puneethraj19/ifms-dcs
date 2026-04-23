import React from "react";
import { Link } from "react-router-dom";
import { Users, Clock, Zap, HardHat, Warehouse, Building2, Factory } from "lucide-react";

export default function DailyWageWorkers() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HERO */}
      <section className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div>
            <span className="bg-blue-100 text-blue-900 text-xs px-3 py-1 rounded-full font-medium">
              LABOR SOLUTIONS
            </span>

            <h1 className="text-5xl font-bold text-gray-900 mt-4 leading-tight">
              Daily Wage <br /> Workers
            </h1>

            <p className="text-gray-600 mt-4 mb-6">
              Reliable manpower for short-term projects. Get verified workers
              for your immediate business needs with rapid deployment.
            </p>

            <div className="flex gap-4">
              <Link
                to="/services"
                className="bg-blue-900 text-white px-6 py-3 rounded-lg font-medium"
              >
                Explore Services
              </Link>

              <Link
                to="/contact"
                className="border border-gray-300 px-6 py-3 rounded-lg font-medium"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1577199001468-44c049e7603f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB3b3JrZXJzJTIwdGVhbSUyMGhlbHBlcnMlMjB3b3JrZm9yY2V8ZW58MXx8fHwxNzc2NDg5MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="workers"
              className="rounded-2xl shadow-xl w-full h-[360px] object-cover"
            />

            {/* FLOAT CARD */}
            <div className="absolute bottom-[-20px] left-6 bg-white rounded-xl shadow-md px-5 py-3 flex items-center gap-3">
              <Users className="text-blue-900" size={22} />
              <div>
                <p className="text-xs text-gray-500">WORKFORCE</p>
                <p className="font-bold text-lg text-gray-900">15,000+</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Our Key Features
        </h2>
        <p className="text-gray-500 mb-10 text-sm">
          We provide the best-in-class labor solutions tailored for flexibility and speed.
        </p>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <Clock className="text-blue-900 mb-3 mx-auto" />
            <h3 className="font-semibold mb-2">Flexible Hiring</h3>
            <p className="text-gray-500 text-sm">
              Hire workers as per your need and project demand.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <Users className="text-blue-900 mb-3 mx-auto" />
            <h3 className="font-semibold mb-2">Verified Workers</h3>
            <p className="text-gray-500 text-sm">
              Background checked and trained workforce.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
            <Zap className="text-blue-900 mb-3 mx-auto" />
            <h3 className="font-semibold mb-2">Rapid Deployment</h3>
            <p className="text-gray-500 text-sm">
              Get manpower within hours of request.
            </p>
          </div>

        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Industries Served
          </h2>
          <span className="text-blue-900 text-sm cursor-pointer">
            See all sectors →
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <HardHat className="mx-auto text-blue-900 mb-2" />
            <p className="text-sm font-medium">Construction</p>
          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <Warehouse className="mx-auto text-blue-900 mb-2" />
            <p className="text-sm font-medium">Warehousing</p>
          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <Building2 className="mx-auto text-blue-900 mb-2" />
            <p className="text-sm font-medium">Events</p>
          </div>

          <div className="bg-white rounded-xl p-5 text-center shadow-sm">
            <Factory className="mx-auto text-blue-900 mb-2" />
            <p className="text-sm font-medium">Manufacturing</p>
          </div>

        </div>
      </section>

    </div>
  );
}