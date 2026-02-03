import React from 'react';
import Button from './ui/Button';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=2000"
          alt="Industrial manufacturing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/80 to-black/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight uppercase heading-font">
            Precision-Engineered <br />
            <span className="text-[#bf1e2e]">Galvanised</span> Modular Boxes
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
            High-performance modular and MCB outer boxes manufactured in Hyderabad for industrial,
            infrastructure, and bulk electrical applications. Built for reliability, delivered for
            excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
            className="border-white text-white hover:bg-amber-50 hover:text-black"
              onClick={() =>
                document.getElementById('products')?.scrollIntoView()
              }
            >
              View Products
            </Button>

            <Button
              className="border-white text-white hover:bg-amber-50 hover:text-black"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView()
              }
            >
              Contact for Bulk Orders
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-8 border-white/10 pb-10">
            <div>
              <p className="text-3xl font-bold text-white heading-font">10+</p>
              <p className="text-sm text-slate-400 uppercase tracking-tighter">
                Modular Sizes
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white heading-font">100%</p>
              <p className="text-sm text-slate-400 uppercase tracking-tighter">
                Galvanised Sheet
              </p>
            </div>

            <div className="hidden md:block">
              <p className="text-3xl font-bold text-white heading-font">
                Telangana
              </p>
              <p className="text-sm text-slate-400 uppercase tracking-tighter">
                Delivery Ready
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
