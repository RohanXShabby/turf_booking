"use client";

import React from 'react';
import Navbar from '../components/sections/Navbar';
import Hero from '../components/sections/Hero';
import Philosophy from '../components/sections/Features';
import NearbyTurfs from '../components/sections/NearbyTurfs';
import GridSection from '../components/sections/GridSection';
import ComingSoon from '../components/sections/CTA';
import Footer from '../components/sections/Footer';
import SmoothScroll from '../components/animations/SmoothScroll';

export default function Home() {
  return (
    <SmoothScroll>
      <main className="flex flex-col min-h-screen bg-background overflow-x-hidden">
        <Navbar />
        <Hero />
        <Philosophy />
        <NearbyTurfs />
        <GridSection />
        <ComingSoon />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
