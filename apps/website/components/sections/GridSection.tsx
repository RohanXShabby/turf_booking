"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Zap, Target, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const GridSection = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    
    gsap.from(".grid-item", {
      opacity: 0,
      y: 50,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: container });

  return (
    <section ref={container} className="bg-background py-40 border-t border-white/5">
      <div className="container mx-auto px-8">
        <div className="flex flex-col gap-6 mb-24 items-center justify-center text-center">
            <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">03 / PREMIUM FEATURES</span>
            <h2 className="text-5xl md:text-7xl font-black font-display uppercase tracking-tight max-w-2xl leading-[0.9]">ELITE <span className="text-outline italic font-normal">ENGINE.</span></h2>
        </div>

        <div className="grid grid-cols-12 gap-8 items-stretch auto-rows-fr">
          
          <div className="grid-item col-span-12 md:col-span-8 relative rounded-3xl overflow-hidden aspect-video border border-white/5 group shadow-2xl">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-60"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2000")' }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
            
            <div className="absolute top-10 right-10 flex gap-2">
               <div className="px-5 py-2.5 bg-primary/20 backdrop-blur-md rounded-full border border-primary/20 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  <span className="text-[10px] font-black tracking-widest text-primary uppercase">Live Connectivity</span>
               </div>
            </div>

            <div className="absolute bottom-12 left-12">
               <div className="flex flex-col gap-2 mb-10 overflow-hidden">
                 <h3 className="text-5xl md:text-7xl font-black font-display uppercase tracking-tighter translate-y-4 group-hover:translate-y-0 transition-transform duration-700 leading-none">Vortex <br />Arena 01</h3>
                 <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest translate-y-16 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">FIFA Quality Pro • Digital Ecosystem</p>
               </div>
               
               <button className="w-20 h-20 rounded-full bg-primary text-black flex items-center justify-center hover:scale-110 transition-transform">
                  <ArrowUpRight size={32} />
               </button>
            </div>
          </div>
          
          <div className="grid-item col-span-12 md:col-span-4 bg-primary text-black rounded-3xl p-12 flex flex-col justify-between group hover:rotate-1 transition-transform cursor-pointer shadow-2xl">
            <Zap className="text-black group-hover:animate-bounce-slow" size={56} fill="currentColor" />
            <div>
               <h3 className="text-5xl font-black font-display uppercase tracking-tighter mb-8 leading-none">Kinetic <br />Flow.</h3>
               <p className="text-xs font-bold leading-relaxed uppercase tracking-widest font-display opacity-80">Autonomous booking interface and real-time biometric tracking across all systems.</p>
            </div>
          </div>
          
          <div className="grid-item col-span-12 md:col-span-4 bg-surface-glass border border-white/5 rounded-3xl p-12 flex flex-col justify-between group hover:border-primary/50 transition-all backdrop-blur-md">
             <div className="flex justify-between items-start">
                <Target size={32} className="text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] font-black tracking-[0.4em] text-muted uppercase">Precision State</span>
             </div>
             
             <div>
                <div className="text-7xl font-black font-display uppercase mb-2 group-hover:text-primary transition-colors">99.9%</div>
                <div className="text-[10px] font-black tracking-widest uppercase opacity-30">Booking Reliability</div>
             </div>
          </div>
          
          <div className="grid-item col-span-12 md:col-span-8 bg-surface-glass border border-white/5 rounded-3xl p-12 flex items-center justify-between group hover:border-primary/50 transition-all cursor-pointer backdrop-blur-md">
             <div className="flex flex-col gap-6">
               <div className="flex items-center gap-4">
                  <Award size={24} className="text-primary/50" />
                  <span className="text-[10px] font-black tracking-[0.4em] text-muted uppercase">MEMBER TIERED ACCESS</span>
               </div>
               <div className="text-4xl md:text-6xl font-black font-display uppercase tracking-tighter group-hover:text-primary leading-none italic transition-colors">
                 ELITE STATUS <br />MANAGEMENT.
               </div>
             </div>
             
             <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                <ArrowUpRight size={40} />
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default GridSection;
