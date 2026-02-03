import React from 'react';
import { PRODUCTS } from '../constants';

const Products = () => {
  return (
    <section id="products" className="py-24 bg-[#f4f4f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 uppercase heading-font">
            Our Product Range
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore our specialized range of electrical enclosures, designed for
            residential, commercial, and heavy-duty industrial environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="bg-white group overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-200"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"></div>
              </div>

              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-3 heading-font">
                  {product.title}
                </h3>

                <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                  {product.description}
                </p>

                <div className="space-y-2 mb-8">
                  {product.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="flex items-center text-xs text-slate-500 font-semibold uppercase tracking-wider"
                    >
                      <div className="w-2 h-2 bg-[#800000] mr-3"></div>
                      {spec}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView()
                  }
                  className="w-full py-3 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-widest hover:bg-[#800000] hover:text-white hover:border-[#800000] transition-all duration-300"
                >
                  Request Quotation
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-[#800000] p-10 flex flex-col md:flex-row items-center justify-between">
          <div className="text-white mb-6 md:mb-0">
            <h4 className="text-2xl font-bold heading-font mb-2 uppercase">
              Need Custom Sizes?
            </h4>
            <p className="text-white/80">
              We manufacture custom-dimension boxes for specific infrastructure
              requirements.
            </p>
          </div>

          <button
            onClick={() =>
              document.getElementById('contact')?.scrollIntoView()
            }
            className="px-8 py-3 bg-white text-[#800000] font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors"
          >
            Inquire Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
