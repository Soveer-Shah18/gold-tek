import React from 'react';

const Industries = () => {
  const sectors = [
    { title: 'Electrical Contractors', icon: '⚡' },
    { title: 'Builders & Developers', icon: '🏗️' },
    { title: 'Infrastructure Projects', icon: '🛣️' },
    { title: 'Industrial Facilities', icon: '🏭' },
  ];

  return (
    <section id="industries" className="py-24 bg-[#f4f4f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 uppercase heading-font">
            Industries We Serve
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Providing essential electrical infrastructure components across multiple sectors.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector, idx) => (
            <div
              key={idx}
              className="bg-white p-10 text-center border-b-4 border-transparent hover:border-[#800000] shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl mb-4">{sector.icon}</div>
              <h3 className="font-bold text-slate-900 heading-font uppercase text-sm tracking-wider">
                {sector.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
