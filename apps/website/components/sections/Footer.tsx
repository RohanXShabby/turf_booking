import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-black py-16 border-t border-white/5">
      <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-xl font-display font-black tracking-tighter text-white">
          TURFKINETIC
        </div>
        
        <div className="flex gap-10 text-[10px] font-black tracking-widest text-muted uppercase">
          <Link href="#" className="hover:text-primary transition-colors">PRIVACY POLICY</Link>
          <Link href="#" className="hover:text-primary transition-colors">TERMS OF SERVICE</Link>
          <Link href="#" className="hover:text-primary transition-colors">INSTAGRAM</Link>
        </div>
        
        <div className="text-[10px] font-black tracking-widest text-muted uppercase">
          © 2026 TURFKINETIC. THE KINETIC GALLERY.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
