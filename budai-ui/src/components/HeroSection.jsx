import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-black">
      {/* Glow Effects */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-cyan-500/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 blur-[100px] rounded-full"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/20 blur-[100px] rounded-full"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 md:mb-6 leading-tight">
          <span className="text-orange-500">AI</span> POWERED BY
        </h1>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-8 md:mb-12">
          Human Intelligence
        </h2>
        <button className="bg-orange-600 hover:bg-orange-700 px-8 py-3 md:px-10 md:py-4 rounded-full text-base md:text-lg font-medium transition transform hover:scale-105">
          Book A Demo
        </button>
      </div>

      {/* Laptop Screen Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-48 md:h-80 lg:h-96">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-11/12 md:w-4/5 max-w-6xl h-full">
          <div 
            className="w-full h-full"
            style={{
              background: 'linear-gradient(to bottom, rgba(100, 200, 255, 0.3) 0%, rgba(100, 200, 255, 0.15) 50%, rgba(100, 200, 255, 0.05) 100%)',
              clipPath: 'polygon(20% 0%, 80% 0%, 95% 100%, 5% 100%)',
              boxShadow: '0 -30px 120px rgba(100, 200, 255, 0.4), inset 0 -2px 40px rgba(100, 200, 255, 0.3)'
            }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;