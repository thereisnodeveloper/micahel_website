import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import StyleQuiz from './components/StyleQuiz';
import Viewer360 from './components/Viewer360';
import Collections from './components/Collections';
import Occasions from './components/Occasions';
import Consulting from './components/Consulting';
import Story from './components/Story';
import QuickOrder from './components/QuickOrder';
import Accessories from './components/Accessories';
import VirtualTour from './components/VirtualTour';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Footer from './components/Footer';
import './index.css';

function App() {
  // Scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Smooth scroll for anchor links
  useEffect(() => {
    const handleClick = (e) => {
      const href = e.target.closest('a')?.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="app">
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <StyleQuiz />
        <Viewer360 />
        <Collections />
        <Occasions />
        <Consulting />
        <QuickOrder />
        <Accessories />
        <Story />
        <VirtualTour />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

export default App;
