import React from 'react';
import plant from "../assets/plant.jpg";

const ServicesSection = () => {
  const services = [
    {
      title: 'AI creative services',
      icon: '🎨',
      description: 'Creative design powered by AI'
    },
    {
      title: 'AI digital marketing services',
      icon: '📱',
      description: 'Smart marketing solutions'
    },
    {
      title: 'AI web development services',
      icon: '💻',
      description: 'Intelligent web solutions'
    },
    {
      title: 'AI Content marketing services',
      icon: '📝',
      description: 'Content that converts'
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-black">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <div className="order-2 lg:order-1">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3">
            AI-powered marketing services
          </h2>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl mb-6 text-gray-400">
            for tomorrow
          </h3>
          <p className="text-gray-400 mb-10 text-base md:text-lg leading-relaxed">
            Welcome to Bud AI World, your one-stop destination for solutions that are inherently affordable and for services that are outrageously mind-blowing. Get ready to push the bars of creative thinking and expand the limits of what is really possible! Gear up to embrace the future!
          </p>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 hover:border-orange-500 transition-all duration-300 group cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/10 group-hover:to-orange-500/5 transition-all duration-300"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h4 className="text-base md:text-lg font-semibold mb-2 leading-tight">{service.title}</h4>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-gray-500">{service.description}</span>
                    <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-orange-500/50">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M9 5l7 7-7 7"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-orange-600 hover:bg-orange-700 px-6 py-3 rounded-full font-medium transition transform hover:scale-105">
              Explore AI-powered services
            </button>
            <button className="border border-white hover:bg-white hover:text-black px-6 py-3 rounded-full font-medium transition">
              Book a Free Consultation
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="order-1 lg:order-2">
          <div className="relative h-96 md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={plant}
              alt="Plant"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;