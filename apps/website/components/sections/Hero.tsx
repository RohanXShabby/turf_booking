"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const container = useRef<HTMLDivElement>(null);
  const bgImage = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current || !bgImage.current) return;

    // Parallax background
    gsap.to(bgImage.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: 1, // Faster scrub for better responsiveness
      },
    });

    // Fade and slide effects with faster timing
    const tl = gsap.timeline({
      defaults: {
        ease: "power2.out",
        duration: 0.8,
      }
    });

    tl.from(".hero-reveal", {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      delay: 0.5,
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-dvh flex items-center justify-center pt-24 overflow-hidden bg-background">
      {/* Background Image with Cinematic Overlay */}
      <div 
        ref={bgImage}
        className="absolute top-0 left-0 w-full h-[120%] z-0 opacity-40 grayscale pointer-events-none"
        style={{
          backgroundImage: 'url("/hero_cinematic.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform' // Hardware acceleration
        }}
      />
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-background via-transparent to-background z-1" />
      
      <div className="container relative z-10 flex flex-col items-center">
        <h1 className="hero-reveal text-7xl md:text-9xl font-black leading-none mb-6 font-display uppercase tracking-tight text-center">
          THE FIELD <br />
          <span className="italic-title italic text-primary drop-shadow-[0_0_15px_rgba(212,255,0,0.5)]">IS YOURS.</span>
        </h1>
        
        <p className="hero-reveal text-sm md:text-lg text-muted max-w-xl mb-12 uppercase font-medium leading-relaxed tracking-tight text-center font-display opacity-80">
          Find and book elite turf facilities near you. Simple, fast, and professional.
        </p>

        <div className="hero-reveal relative group p-[2px] rounded-full overflow-hidden mb-16">
          <div className="absolute inset-0 bg-linear-to-r from-primary via-white to-primary animate-gradient-x opacity-50 group-hover:opacity-100 transition-opacity" />
          <button className="relative bg-background text-foreground px-10 py-5 rounded-full text-sm font-black tracking-widest uppercase flex items-center gap-3 transition-all hover:bg-transparent hover:text-black">
            EXPLORE NEARBY <MapPin size={18} />
          </button>
        </div>
        
        <div className="hero-reveal flex gap-12 mt-4 opacity-50">
          {["Instant Booking", "Digital Entry", "Elite Status"].map((item) => (
             <div key={item} className="flex flex-col items-center gap-2 group cursor-pointer transition-opacity hover:opacity-100">
                <div className="hero-dash w-8 h-0.5 bg-primary group-hover:w-16 transition-all" />
                <span className="text-[10px] font-black tracking-[0.3em] text-muted group-hover:text-primary uppercase">{item}</span>
             </div>
          ))}
        </div>
      </div>
      
      {/* Decorative vertical divider */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-linear-to-b from-primary/50 to-transparent z-10" />
    </section>
  );
};

export default Hero;
