import React from "react";
import Link from "next/link";
import { Globe, Mail, Link as LinkIcon, Share2, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background py-32 border-t border-white/5 relative">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          <div className="flex flex-col gap-8 col-span-1 lg:col-span-1">
             <div className="flex items-center gap-2 group cursor-pointer" onClick={scrollToTop}>
               <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center group-hover:rotate-180 transition-all duration-700">
                  <div className="w-4 h-4 rounded-full bg-black" />
               </div>
               <div className="text-2xl font-display font-black tracking-tighter text-white">
                 TURFKINETIC
               </div>
             </div>
             <p className="text-xs text-white/40 uppercase font-black leading-relaxed tracking-widest max-w-[240px]">
               The next generation of athletic booking infrastructure.
             </p>
          </div>

          <div className="flex flex-col gap-6">
             <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">NAVIGATION</span>
             <div className="flex flex-col gap-4 text-[10px] font-black tracking-widest text-[#8c928c] uppercase">
                {["Experience", "Nearby Arenas", "Technology", "Elite Club", "Join Waitlist"].map((item) => (
                  <Link key={item} href="#" className="hover:text-primary transition-all hover:translate-x-1">{item}</Link>
                ))}
             </div>
          </div>

          <div className="flex flex-col gap-6">
             <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">LEGAL + SOCIAL</span>
             <div className="flex flex-col gap-4 text-[10px] font-black tracking-widest text-[#8c928c] uppercase">
                <Link href="#" className="hover:text-primary transition-all hover:translate-x-1">Privacy Policy</Link>
                <Link href="#" className="hover:text-primary transition-all hover:translate-x-1">Terms of Service</Link>
                <Link href="#" className="hover:text-primary transition-all hover:translate-x-1">Cookie Policy</Link>
                <div className="flex gap-4 mt-4 pt-4 border-t border-white/5">
                   <LinkIcon size={16} className="text-white/40 hover:text-primary transition-colors cursor-pointer" />
                   <Share2 size={16} className="text-white/40 hover:text-primary transition-colors cursor-pointer" />
                   <Mail size={16} className="text-white/40 hover:text-primary transition-colors cursor-pointer" />
                   <Globe size={16} className="text-white/40 hover:text-primary transition-colors cursor-pointer" />
                </div>
             </div>
          </div>

          <div className="flex flex-col gap-6 justify-between items-end">
             <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center group cursor-pointer hover:bg-primary hover:text-black transition-all" onClick={scrollToTop}>
                <ArrowUp size={24} className="group-hover:-translate-y-2 transition-transform duration-500" />
             </div>
             <div className="flex items-center gap-2 text-[10px] font-black tracking-widest text-primary uppercase">
                <Globe size={12} className="animate-pulse" />
                <span>London GBR (UTC +0)</span>
             </div>
          </div>

        </div>
        
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="text-[10px] font-black tracking-[0.2em] text-[#8c928c] uppercase">
              © 2026 TURFKINETIC. THE KINETIC GALLERY. DEVELOPED FOR ELITE PLAYERS.
           </div>
           
           <div className="flex items-center gap-4">
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
              <span className="text-[10px] font-black tracking-[0.2em] text-[#8c928c] uppercase">SYSTEMS STATUS: OPTIMAL</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
