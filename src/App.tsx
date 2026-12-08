import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CareerGoal } from './components/CareerGoal';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Academic } from './components/Academic';
import { Journey } from './components/Journey';
import { Activity } from './components/Activity';
import { Playground } from './components/Playground';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-espresso text-cream">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-caramel focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:text-espresso-darker focus:outline-none"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <CareerGoal />
        <Services />
        <Projects />
        <Academic />
        <Journey />
        <Activity />
        <Playground />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
