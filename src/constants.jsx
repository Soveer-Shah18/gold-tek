import React from 'react';

export const COLORS = {
  primary: '#800000', // Muted Red / Maroon
  secondary: '#333333', // Industrial Dark Gray
  accent: '#f4f4f4', // Light Gray background
  text: '#1a1a1a',
};

export const NAVIGATION = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Industries', href: '#industries' },
  { name: 'Contact', href: '#contact' },
];

export const PRODUCTS = [
  {
    id: 1,
    title: 'Galvanised Modular Boxes',
    description:
      'Precision-punched modular switch boxes available in all standard sizes (1M to 18M).',
    specs: ['G.I. Sheet', 'Rust Resistant', 'Standard Knockouts'],
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: 'MCB Outer Boxes',
    description:
      'Durable outer enclosures for Miniature Circuit Breakers, ensuring electrical safety.',
    specs: ['Double Door / Single Door', 'Powder Coated Finish', 'Easy Installation'],
    image:
      'https://images.unsplash.com/photo-1558444479-c8482a830501?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'Custom Industrial Enclosures',
    description:
      'Bespoke factory-grade boxes manufactured according to specific project blueprints.',
    specs: ['Custom Dimensions', 'Heavy Duty', 'Bulk Production'],
    image:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800',
  },
];

export const FEATURES = [
  {
    title: 'Factory-Direct',
    description: 'Manufactured in our state-of-the-art facility in Hyderabad.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    title: 'High-Quality GI',
    description:
      'We use premium galvanised sheets to prevent corrosion and ensure longevity.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    title: 'Bulk Capacity',
    description:
      'Capable of handling high-volume orders for large-scale infrastructure projects.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      </svg>
    ),
  },
];
