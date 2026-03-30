"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Star, Clock, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const turfs = [
  { id: 1, name: "Vortex Ground 01", location: "Chelsea, London", rating: 4.8, price: "£65/hr", image: "https://images.unsplash.com/photo-1541888941295-1bc437e4726e?q=80&w=1200" },
  { id: 2, name: "Kinetic Pitch B", location: "Kensington, London", rating: 4.9, price: "£85/hr", image: "https://images.unsplash.com/photo-1577935703881-81f9ef312d8a?q=80&w=1200" },
  { id: 3, name: "Apex Arena", location: "Shoreditch, London", rating: 4.7, price: "£75/hr", image: "https://images.unsplash.com/photo-1624880351068-964ba49195bd?q=80&w=1200" },
  { id: 4, name: "Shadow Field", location: "Hackney, London", rating: 4.9, price: "£95/hr", image: "https://images.unsplash.com/photo-1606925797300-0b35e9d17400?q=80&w=1200" },
];

const NearbyTurfs = () => {
  const container = useRef<HTMLDivElement>(null);
  const carousel = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useGSAP(() => {
    if (!container.current) return;
    
    gsap.from(".turf-card", {
      opacity: 0,
      scale: 0.9,
      y: 50,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: container, dependencies: [mounted] });

  const scrollLeft = () => {
    if (carousel.current) {
      carousel.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carousel.current) {
      carousel.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  if (!mounted) {
    return (
       <section className="bg-background py-40 min-h-screen border-t border-white/5 opacity-0" />
    );
  }

  return (
    <section ref={container} className="bg-[#0c0d0a] py-40 overflow-hidden relative border-t border-white/5">
      <div className="container px-8">
        <div className="flex items-end justify-between mb-20 gap-8">
          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">02 / LOCAL EXPERIENCES</span>
            <h2 className="text-5xl md:text-7xl font-black font-display uppercase tracking-tight leading-none">NEARBY <span className="italic-title italic font-normal text-outline">ARENAS.</span></h2>
          </div>
          
          <div className="flex gap-4">
            <button onClick={scrollLeft} className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all group active:scale-90">
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button onClick={scrollRight} className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all group active:scale-90">
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
      
      <div 
        ref={carousel}
        data-lenis-prevent
        className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory px-8 md:px-[10%] pb-10"
      >
        {turfs.map((turf) => (
          <div 
            key={turf.id}
            className="turf-card min-w-[340px] md:min-w-[480px] aspect-4/5 bg-surface relative rounded-2xl overflow-hidden snap-center group cursor-pointer border border-white/5 hover:border-primary/50 transition-all duration-500 shadow-2xl"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
              style={{ backgroundImage: `url(${turf.image})` }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-80" />
            
            {/* Top Badge */}
            <div className="absolute top-6 right-6 px-4 py-2 bg-black/80 backdrop-blur-md rounded-full flex items-center gap-2 border border-white/10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
               <span className="text-[10px] font-bold text-white tracking-widest">{turf.price}</span>
            </div>

            <div className="absolute bottom-10 left-10 right-10">
               <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1 text-primary">
                     {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < Math.floor(turf.rating) ? "currentColor" : "none"} />
                     ))}
                  </div>
                  <span className="text-[10px] font-black tracking-widest text-[#8c928c] uppercase">{turf.rating} Rating</span>
               </div>
               
               <h3 className="text-3xl md:text-5xl font-black font-display uppercase tracking-tighter leading-none group-hover:text-primary transition-colors duration-500">{turf.name}</h3>
               
               <div className="flex flex-col gap-4 mt-6 pt-6 border-t border-white/5 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                  <div className="flex items-center gap-3">
                     <MapPin size={16} className="text-primary" />
                     <span className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">{turf.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <Clock size={16} className="text-primary/50" />
                     <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">AVAILABLE SLOTS: 4</span>
                  </div>
               </div>
            </div>
          </div>
        ))}
        
        {/* Placeholder/More */}
        <div className="min-w-[400px] flex items-center justify-center border border-dashed border-white/10 rounded-2xl group cursor-pointer hover:border-primary/30 transition-all bg-surface/20">
           <span className="text-xs font-black tracking-[0.4em] text-muted group-hover:text-primary uppercase transition-colors">EXPLORE ALL ARENAS</span>
        </div>
      </div>
    </section>
  );
};

export default NearbyTurfs;
