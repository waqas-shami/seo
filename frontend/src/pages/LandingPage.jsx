import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import SocialProof from '../components/SocialProof';
import HowItWorks from '../components/HowItWorks';
import PricingSection from '../components/PricingSection';
import Portfolio from '../components/Portfolio';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import { Toaster } from '../components/ui/sonner';

const LandingPage = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(savedTheme);
  }, []);

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <Hero />
        <SocialProof />
        <HowItWorks />
        <PricingSection />
        <Portfolio />
        <FAQ />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default LandingPage;