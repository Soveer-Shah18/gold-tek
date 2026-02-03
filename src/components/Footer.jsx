import React from 'react';
import { NAVIGATION } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <span className="text-3xl font-bold tracking-tighter heading-font text-white mb-6 block">
              GOLD<span className="text-[#800000]">TEK</span>
            </span>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Precision manufacturing of galvanised modular and MCB boxes in Hyderabad.
              Serving India's growing infrastructure needs since inception.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 heading-font">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors uppercase tracking-tight"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 heading-font">
              Products
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="#products" className="text-slate-400 hover:text-white text-sm">
                  Modular Boxes (1M-18M)
                </a>
              </li>
              <li>
                <a href="#products" className="text-slate-400 hover:text-white text-sm">
                  MCB Outer Boxes
                </a>
              </li>
              <li>
                <a href="#products" className="text-slate-400 hover:text-white text-sm">
                  Custom Enclosures
                </a>
              </li>
              <li>
                <a href="#products" className="text-slate-400 hover:text-white text-sm">
                  Bulk Supply
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 heading-font">
              Headquarters
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Plot No. 42, Industrial Area,
              <br />
              Hyderabad, Telangana - 5000XX
              <br />
              India
            </p>
            <p className="text-slate-400 text-sm mb-2">Phone: +91 99XXXX XXXX</p>
            <p className="text-slate-400 text-sm">Email: goldtekcare@gmail.com</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} GoldTek Manufacturing. All Rights Reserved.
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="text-slate-500 hover:text-white transition-colors"
            >
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
