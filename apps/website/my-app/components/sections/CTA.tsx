import React from 'react';

const ComingSoon = () => {
  return (
    <section className="bg-background py-32 border-t border-outline overflow-hidden">
      <div className="container mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-20">
        
        {/* Coming Soon Text */}
        <div className="w-full md:w-1/2">
          <div className="relative">
             <h2 className="text-8xl md:text-[10rem] font-black leading-none uppercase mb-2">Coming</h2>
             <h2 className="text-8xl md:text-[10rem] font-black leading-none uppercase text-outline">Soon</h2>
          </div>
          <p className="mt-12 text-muted text-sm md:text-lg font-medium max-w-sm uppercase leading-relaxed tracking-tight opacity-70 font-display">
            Join the waitlist for early access to premium turf venues and exclusive member rates.
          </p>
        </div>
        
        {/* Notify Form */}
        <div className="w-full md:w-1/3 flex flex-col gap-6">
           <div className="text-[10px] font-bold tracking-widest uppercase opacity-40">Your Email Address</div>
           <div className="w-full h-px bg-outline" />
           <input 
              type="email" 
              placeholder="" 
              className="bg-transparent border-none outline-none py-4 text-3xl font-black uppercase tracking-widest focus:text-primary transition-colors text-white"
           />
           <button className="w-full bg-primary text-black py-5 rounded-sm font-black tracking-widest uppercase hover:brightness-110 transition-all font-display">
              NOTIFY ME
           </button>
        </div>
        
      </div>
    </section>
  );
};

export default ComingSoon;
