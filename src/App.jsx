import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesBar from './components/FeaturesBar';
import LatestProducts from './components/LatestProducts';
import PromotionalBanners from './components/PromotionalBanners';
import BestSelling from './components/BestSelling';
import DealOfTheDay from './components/DealOfTheDay';
import ShopByCategory from './components/ShopByCategory';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Smooth scroll reveal effect
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <main>
        <Hero />

        <div className="relative z-20 -mt-10 mb-[-40px]">
          <FeaturesBar />
        </div>

        <LatestProducts />
        <PromotionalBanners />
        <BestSelling />
        <DealOfTheDay />
        <ShopByCategory />
      </main>

      <Footer />

      {/* Modern UI Effects - Floating elements */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-400/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-2/3 right-1/10 w-[500px] h-[500px] bg-teal-400/5 rounded-full blur-[150px]" />
      </div>
    </div>
  );
}

export default App;
