import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-64 h-64 bg-[#f4f4f4] z-0"></div>
            <img
              src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000"
              alt="Factory Floor"
              className="relative z-10 w-full h-125 object-cover rounded-sm shadow-2xl shadow-black/10"
            />
            <div className="absolute -bottom-8 -right-8 bg-[#800000] p-8 text-white z-20 hidden md:block">
              <p className="text-4xl font-bold heading-font">Quality</p>
              <p className="text-sm uppercase tracking-widest opacity-80">
                Guaranteed
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 uppercase heading-font">
              Empowering Infrastructure with{' '}
              <span className="text-[#800000]">Reliability</span>
            </h2>
            <div className="w-20 h-1 bg-[#800000] mb-8"></div>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Based in the industrial heart of Hyderabad, GoldTek specializes in
              the production of high-grade galvanised modular boxes and MCB outer
              boxes. Our factory output is designed to meet the rigorous demands
              of modern electrical installations.
            </p>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We leverage advanced manufacturing processes to ensure every box
              that leaves our facility is perfectly punched, rust-resistant, and
              durable enough for heavy industrial use. Our focus is on providing
              distributors and builders with a consistent, factory-direct supply
              chain.
            </p>

            <ul className="space-y-4">
              {[
                'High-tensile strength galvanised steel',
                'Precision knockout holes for easy wiring',
                'Uniform sizing for standard switch plate compatibility',
                'Ethically manufactured in Hyderabad, India',
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-slate-100 mr-4 mt-1">
                    <svg
                      className="w-4 h-4 text-[#800000]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      />
                    </svg>
                  </span>
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
