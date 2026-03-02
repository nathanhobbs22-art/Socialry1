import React from 'react';
import { Navbar, Footer } from '../components/Layout';
import { Hero, PricingSection, FAQ, Gallery } from '../components/HomeComponents';

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-pink-100 selection:text-socialry-pink-dark">
      <Navbar />
      <Hero />
      <PricingSection />
      <FAQ />
      <Gallery />
      <Footer />
    </div>
  );
}
