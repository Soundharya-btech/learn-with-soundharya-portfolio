import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import Portfolio from './components/Portfolio';
import CaseStudies from './components/CaseStudies';
import CreativeShowcase from './components/CreativeShowcase';
import Process from './components/Process';
import Clients from './components/Clients';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import LiveSessions from './components/LiveSessions';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');

  return (
    <div className="min-h-screen bg-white text-[#0A1628]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onSelectServiceForContact={setPreselectedService} />
        <WhyWorkWithMe />
        <Portfolio />
        <CaseStudies />
        <CreativeShowcase />
        <Process />
        <Clients />
        <Testimonials />
        <Blog />
        <LiveSessions onSelectTraining={setPreselectedService} />
        <FAQ />
        <Contact preselectedService={preselectedService} />
      </main>
      <Footer />
    </div>
  );
}
