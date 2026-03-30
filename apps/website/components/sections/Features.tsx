"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const container = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current || !line.current) return;

    // Headline reveal
    gsap.from(".phil-reveal", {
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".phil-reveal",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Vertical line animation
    gsap.from(line.current, {
      scaleY: 0,
      transformOrigin: "top",
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        end: "center center",
        scrub: true,
      },
    });

    // Sub-features reveal
    gsap.from(".feature-reveal", {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".feature-reveal",
        start: "top 90%",
      }
    })
  }, { scope: container });

  return (
    <section ref={container} className="bg-background py-40 flex flex-col items-center">
      <div className="container flex flex-col items-center gap-12">
        <div className="phil-reveal flex flex-col items-center gap-4">
           <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">01 / OUR PHILOSOPHY</span>
           <div className="w-12 h-1 bg-primary rounded-full" />
        </div>

        <div className="phil-reveal relative px-8">
          <h2 className="text-6xl md:text-9xl font-black leading-[0.85] uppercase font-display max-w-2xl text-center tracking-tighter">
            REDEFINING <br /> 
            <span className="text-outline italic font-normal">THE GAME.</span>
          </h2>
          
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-4 rotate-90">
             <span className="text-[10px] font-bold tracking-[0.5em] text-muted uppercase">PRECISION</span>
             <ChevronRight className="text-primary animate-pulse" size={14} />
          </div>
        </div>
        
        <div ref={line} className="w-px h-60 bg-linear-to-b from-primary to-transparent my-10" />
        
        <p className="phil-reveal text-xl md:text-3xl text-muted max-w-4xl font-medium leading-[1.4] opacity-80 text-center font-display tracking-tight px-12">
          The pitch is a high-performance sanctuary. We connect the physical game with real-time biometric and environmental analytics.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mt-32 px-12 w-full max-w-7xl">
           {[
             { id: "01", title: "PRO-ACTIVE SCHEDULING", text: "Algorithm-driven suggest for peak performance hours." },
             { id: "02", title: "SEAMLESS ENTRY", text: "Biometric and digital signature access for ultimate security." },
             { id: "03", title: "LIVE TELEMETRY", text: "Integrated data tracking for every session and move." }
           ].map((feature) => (
             <div key={feature.id} className="feature-reveal flex flex-col gap-6 group hover:translate-y-[-10px] transition-transform duration-500">
               <span className="text-5xl font-black font-display text-white/5 opacity-10 group-hover:text-primary transition-all duration-700">{feature.id}</span>
               <h3 className="text-xl font-black uppercase font-display tracking-tighter group-hover:text-primary transition-colors">{feature.title}</h3>
               <p className="text-xs text-muted uppercase tracking-widest leading-relaxed opacity-40 font-bold group-hover:opacity-100 transition-opacity">{feature.text}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
