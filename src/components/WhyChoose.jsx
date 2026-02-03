import React from 'react';
import { FEATURES } from '../constants';

const WhyChoose = () => {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 uppercase heading-font">
              Why B2B Partners Choose GoldTek
            </h2>
            <p className="text-slate-600">
              Reliable manufacturing from the heart of Telangana, ensuring your
              projects never stall due to supply issues.
            </p>
          </div>
          <div className="h-1 grow bg-slate-100 hidden md:block"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {FEATURES.map((feature, idx) => (
            <div key={idx} className="relative group">
              <div className="mb-6 text-[#800000] transform transition-transform group-hover:scale-110 duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 heading-font uppercase">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-6 w-12 h-1 bg-[#800000]/20 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 bg-slate-900 p-8 md:p-16">
          <div>
            <h3 className="text-3xl font-bold text-white mb-6 uppercase heading-font">
              Hyderabad Factory Production
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Our facility in Hyderabad is equipped with precision machinery to
              handle large-scale stamping and punching operations. We maintain
              strict quality control to ensure every piece meets the BIS
              standards and project specifications of our clients.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-white/5 border border-white/10">
                <p className="text-white font-bold mb-1">24/7 Production</p>
                <p className="text-xs text-slate-500 uppercase">
                  Ready for urgent orders
                </p>
              </div>
              <div className="p-4 bg-white/5 border border-white/10">
                <p className="text-white font-bold mb-1">Standardized QC</p>
                <p className="text-xs text-slate-500 uppercase">
                  Every box inspected
                </p>
              </div>
            </div>
          </div>

          <div className="h-full min-h-75">
            <img
              src="https://images.unsplash.com/photo-1553152531-b98a2fc8d3bf?auto=format&fit=crop&q=80&w=1000"
              alt="Factory"
              className="w-full h-full object-cover filter grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
