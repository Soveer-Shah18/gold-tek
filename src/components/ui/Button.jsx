import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
}) => {
  const baseStyles =
    'px-8 py-3 rounded-sm font-medium transition-all duration-300 transform active:scale-95 text-sm uppercase tracking-wider';

  const variants = {
    primary: 'bg-[#800000] text-white hover:bg-[#600000] shadow-md',
    secondary: 'bg-[#333333] text-white hover:bg-[#1a1a1a]',
    outline:
      'border-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
