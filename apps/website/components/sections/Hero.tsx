import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-background">
      {/* Background Image with Cinematic Overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-full z-0 opacity-60"
        style={{
          backgroundImage: 'url("/hero_portrait.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%',
        }}
      />
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-transparent via-background/40 to-background z-1" />
      
      <div className="container relative z-10 flex flex-col items-center">
        <h1 className="text-7xl md:text-9xl font-black leading-none mb-6 font-display uppercase tracking-tight text-center">
          THE FIELD <br />
          <span className="italic-title italic">IS YOURS.</span>
        </h1>
        
        <p className="text-sm md:text-lg text-muted max-w-xl mb-12 uppercase font-medium leading-relaxed tracking-tight text-center font-display opacity-80">
          Elevate your game with seamless turf bookings. Experience the next generation of athletic spaces.
        </p>
        
        <div className="flex flex-col items-center gap-4 group cursor-pointer transition-transform hover:-translate-y-1">
          <div className="hero-dash" />
          <span className="text-xs font-black tracking-widest text-primary uppercase">SCROLL TO EXPLORE</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
