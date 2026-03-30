"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-100 py-6 transition-all duration-500",
        isScrolled ? "bg-black/40 backdrop-blur-2xl border-b border-white/5 py-4 shadow-2xl" : "bg-transparent py-8"
      )}
    >
      <div className="container mx-auto px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center group-hover:rotate-180 transition-transform duration-700">
             <div className="w-4 h-4 rounded-full bg-black" />
          </div>
          <div className="text-2xl font-display font-black tracking-tight text-white group-hover:text-primary transition-colors">
            TURFKINETIC
          </div>
        </Link>
        
        <div className="hidden lg:flex items-center gap-12">
          {["Experience", "Nearby", "Technology", "Elite Club"].map((item) => (
            <Link 
               key={item} 
               href={`#${item.toLowerCase().replace(" ", "-")}`} 
               className="text-[10px] uppercase font-black tracking-[0.3em] text-white/50 hover:text-primary transition-colors relative group py-2"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>
        
        <div className="flex items-center gap-6">
           <button className="hidden md:flex items-center gap-2 group text-[10px] font-black tracking-[0.3em] uppercase transition-colors hover:text-primary">
              SIGN IN <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
           </button>
           <button className="bg-primary text-black px-10 py-5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-all hover:shadow-[0_0_30px_rgba(212,255,0,0.4)] hover:scale-105 active:scale-95 leading-none">
             GET UPDATES
           </button>
           
           <button 
             className="lg:hidden text-white hover:text-primary transition-colors"
             onClick={() => setIsMenuOpen(!isMenuOpen)}
           >
             {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
           </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 bg-black/95 backdrop-blur-3xl z-90 lg:hidden flex flex-col items-center justify-center gap-10 transition-all duration-700",
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-y-10"
        )}
      >
          {["Experience", "Nearby", "Technology", "Elite Club"].map((item) => (
            <Link 
               key={item} 
               href="#" 
               className="text-4xl font-black font-display uppercase tracking-tight hover:text-primary transition-colors"
               onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
          <button className="mt-10 bg-primary text-black px-12 py-6 rounded-full text-sm font-black tracking-widest uppercase shadow-2xl">
             GET EARLY ACCESS
          </button>
      </div>
    </nav>
  );
};

export default Navbar;
