import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 py-10">
      <div className="container mx-auto px-8 flex items-center justify-between">
        <div className="text-xl font-display font-black tracking-tighter text-primary">
          TURFKINETIC
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          <Link href="#about" className="text-xs uppercase font-bold tracking-widest text-primary border-b border-primary pb-1">About</Link>
          <Link href="#contact" className="text-xs uppercase font-bold tracking-widest opacity-80 hover:opacity-100 transition-opacity">Contact</Link>
        </div>
        
        <button className="bg-primary text-black px-6 py-2 rounded-sm text-xs font-black tracking-tighter uppercase">
          GET UPDATES
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
