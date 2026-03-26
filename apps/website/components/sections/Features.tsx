import React from 'react';

const Philosophy = () => {
  return (
    <section className="bg-background py-32 text-center flex flex-col items-center">
      <div className="container flex flex-col items-center gap-10">
        <span className="text-xs font-black tracking-widest text-primary uppercase">OUR PHILOSOPHY</span>
        <h2 className="text-6xl md:text-7xl font-black leading-tight uppercase font-display max-w-md">
          MORE THAN <br /> A GAME.
        </h2>
        
        {/* Vertical line indicator */}
        <div className="w-px h-24 bg-white/20 my-4" />
        
        <p className="text-sm md:text-lg text-muted max-w-2xl font-medium leading-[2.2rem] opacity-70">
          We believe the pitch is a sanctuary. Our mission is to build a global community where every player, from amateur to pro, can experience the kinetic energy of world-class facilities.
        </p>
      </div>
    </section>
  );
};

export default Philosophy;
