import React from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  bg?: 'surface' | 'surface-low' | 'surface-container' | 'surface-high';
}

const Section: React.FC<SectionProps> = ({ id, className = '', children, bg = 'surface' }) => {
  const bgClass = bg ? `bg-[var(--${bg})]` : '';
  
  return (
    <section id={id} className={`${bgClass} ${className}`}>
      <div className="container">
        {children}
      </div>
    </section>
  );
};

export default Section;
