import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AmazingIdeasSection from './components/AmazingIdeasSection';
import PortfolioSection from './components/PortfolioSection';
import ServicesSection from './components/ServiceSection';
import SolutionsSection from './components/SolutionSection';
import WhyChooseSection from './components/WhyChooseSection';
import LetsTalkSection from './components/LetsTalkSection';
import Footer from './components/Footer';


function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navigation />
      <HeroSection />
      <AmazingIdeasSection />
      <PortfolioSection />
      <ServicesSection />
      <SolutionsSection />
      <WhyChooseSection />
      <LetsTalkSection />
      <Footer />
    </div>
  );
}

export default App;