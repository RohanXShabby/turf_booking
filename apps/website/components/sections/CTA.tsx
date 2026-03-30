"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ComingSoon = () => {
  const container = useRef<HTMLDivElement>(null);
  const headline = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current || !headline.current) return;
    
    gsap.from(headline.current, {
      xPercent: -20,
      opacity: 0,
      scrollTrigger: {
        trigger: container.current,
        start: "top 90%",
        end: "bottom center",
        scrub: 1,
      },
    });

    gsap.from(".form-reveal", {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".form-reveal",
        start: "top 90%",
      }
    });

  }, { scope: container });

  return (
    <section ref={container} className="bg-background py-40 overflow-hidden relative border-t border-white/5">
      {/* Background Glow Effect */}
      <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[200px] animate-pulse-slow pointer-events-none" />
      
      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-32">
          
          <div ref={headline} className="w-full lg:w-4/5">
             <div className="relative group">
                <h2 className="text-8xl md:text-[13rem] font-black leading-none uppercase mb-2 tracking-tighter transition-colors duration-700">EXPERIENCE</h2>
                <h2 className="text-8xl md:text-[13rem] font-black leading-none uppercase text-outline tracking-tighter group-hover:-translate-x-10 transition-transform duration-1000 delay-75">KINETIC.</h2>
                
                <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 rotate-12 hidden lg:flex w-44 h-44 rounded-full bg-primary items-center justify-center p-8 text-center text-black font-black uppercase text-xs leading-tight tracking-[0.2em] animate-spin-slow shadow-[0_0_50px_rgba(212,255,0,0.3)]">
                   RESERVATIONS <br /> NOW OPEN
                </div>
             </div>
             
             <p className="mt-20 text-muted text-lg md:text-2xl font-medium max-w-xl uppercase leading-snug tracking-tighter opacity-70 font-display">
                Secure your spot in the elite ecosystem. Access premium venues with robotic precision.
             </p>
          </div>
          
          <div className="form-reveal w-full lg:w-1/3 flex flex-col gap-10 bg-surface/30 p-12 rounded-3xl border border-white/5 hover:border-primary/20 transition-all group backdrop-blur-2xl shadow-2xl overflow-hidden relative">
             <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-30" />
             
             <div className="flex flex-col gap-8">
                <div className="text-[10px] font-black tracking-[0.5em] text-primary uppercase">JOIN THE CLUB</div>
                <div className="relative overflow-hidden group/input">
                   <input 
                      type="email" 
                      placeholder="YOUR@EMAIL.COM" 
                      className="bg-transparent border-none outline-none py-5 text-2xl font-black uppercase tracking-widest focus:text-primary transition-colors text-white w-full peer placeholder:text-white/10"
                   />
                   <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/10 peer-focus:bg-primary transition-all duration-500 origin-left scale-x-100 peer-focus:scale-x-110" />
                   <Send className="absolute right-0 top-1/2 -translate-y-1/2 text-white/10 group-hover/input:text-primary transition-colors duration-500" size={24} />
                </div>
             </div>

             <div className="flex flex-col gap-6">
                <button className="relative w-full overflow-hidden bg-primary text-black py-8 rounded-full font-black tracking-[0.3em] uppercase transition-all font-display flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 shadow-2xl">
                   <span className="relative z-10">NOTIFY ME</span>
                   <ArrowRight size={20} className="relative z-10" />
                </button>
                <div className="text-[10px] text-center font-bold text-[#8c928c] uppercase tracking-[0.3em] opacity-40">NO SPAM. ONLY ELITE STATUS UPDATES.</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComingSoon;
