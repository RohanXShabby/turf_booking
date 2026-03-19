import React from 'react';

const GridSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-12 gap-6 items-stretch">
          
          {/* Elite Arena Card */}
          <div className="col-span-12 md:col-span-8 relative rounded-xl overflow-hidden aspect-video border border-outline">
            <div 
              className="absolute top-0 left-0 w-full h-full bg-cover bg-center transition-transform hover:scale-105"
              style={{ backgroundImage: 'url("/hero_stadium.png")' }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-60" />
            
            <div className="absolute bottom-8 left-8">
               <div className="flex items-center gap-2 mb-2">
                 <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                 <span className="text-[10px] font-bold tracking-widest text-primary uppercase">Live Availability</span>
               </div>
               <h3 className="text-3xl font-black font-display uppercase tracking-tight">Elite Arena 01</h3>
            </div>
          </div>
          
          {/* Kinetic Flow Technology */}
          <div className="col-span-12 md:col-span-4 bg-primary text-on-primary rounded-xl p-10 flex flex-col justify-between transition-transform hover:scale-[1.02]">
            <div className="text-5xl font-black">⚡</div>
            <div>
               <h3 className="text-4xl font-black font-display uppercase tracking-tight mb-4 leading-tight">Kinetic Flow<br />Technology</h3>
               <p className="text-xs font-bold leading-relaxed opacity-80 uppercase tracking-tight font-display">Instant booking, smart entry, and performance tracking integrated into every pitch.</p>
            </div>
          </div>
          
          {/* Rating Card */}
          <div className="col-span-12 md:col-span-4 bg-surface-glass border border-outline rounded-xl p-10 flex flex-col justify-center transition-transform hover:scale-[1.02]">
             <div className="text-5xl font-black font-display uppercase mb-2">98%</div>
             <div className="text-[10px] font-bold tracking-widest uppercase opacity-40">Turf Quality Rating</div>
          </div>
          
          {/* Performance Ready Card */}
          <div className="col-span-12 md:col-span-8 bg-surface-glass border border-outline rounded-xl p-10 flex items-center justify-between group transition-transform hover:scale-[1.02]">
             <div className="text-4xl md:text-5xl font-black font-display uppercase tracking-tighter transition-colors italic group-hover:text-primary">Performance Ready</div>
             
             {/* Play Button Icon */}
             <div className="w-16 h-16 rounded-full bg-foreground flex items-center justify-center transition-transform group-hover:scale-110">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-background border-b-8 border-b-transparent ml-1" />
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default GridSection;
