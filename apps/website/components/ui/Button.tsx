import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  className?: string;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center font-display font-black tracking-widest uppercase transition-all duration-300 cursor-pointer rounded-sm';
  
  const variants = {
    primary: 'bg-primary text-on-primary px-8 py-4 hover:-translate-y-1 hover:brightness-110',
    secondary: 'bg-surface-glass text-primary px-6 py-2 border border-outline-primary hover:bg-surface-bright hover:border-primary',
    tertiary: 'bg-transparent text-primary p-0 border-b-2 border-transparent hover:border-primary rounded-none'
  };
  
  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
