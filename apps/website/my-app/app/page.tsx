import React from 'react';
import Navbar from '../components/sections/Navbar';
import Hero from '../components/sections/Hero';
import Philosophy from '../components/sections/Features';
import GridSection from '../components/sections/GridSection';
import ComingSoon from '../components/sections/CTA';
import Footer from '../components/sections/Footer';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <Philosophy />
      <GridSection />
      <ComingSoon />
      <Footer />
    </main>
  );
}
