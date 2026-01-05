import React from 'react';

const SolutionsSection = () => {
  const solutions = [
    { title: 'Business Operations & Automation Solutions', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop' },
    { title: 'Sales & Lead Generation Solution', image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=400&fit=crop' },
    { title: 'Marketing & Content Intelligence Service Solution', image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=400&fit=crop' },
    { title: 'Website, App & Digital Presence Solutions', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=400&fit=crop' },
    { title: 'Customer Support & Service AI Solutions', image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=400&fit=crop' },
    { title: 'HR, Talent & Training AI Solutions', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=400&fit=crop' },
    { title: 'Finance & Documentation AI Solutions', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=400&fit=crop' }
  ];

  return (
    <section id="solutions" className="py-16 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-black">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3">
          AI-powered
        </h2>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl text-gray-400">
          marketing solutions
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        {solutions.map((solution, idx) => (
          <div 
            key={idx}
            className="relative group overflow-hidden rounded-xl aspect-square cursor-pointer shadow-lg"
          >
            <img 
              src={solution.image} 
              alt={solution.title}
              className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
            <div className="absolute inset-0 flex items-end p-4 md:p-6">
              <h4 className="text-xs sm:text-sm md:text-base font-semibold leading-tight">{solution.title}</h4>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500 transition-all duration-300 rounded-xl"></div>
          </div>
        ))}
      </div>

      <div className="text-center flex flex-col sm:flex-row justify-center gap-4">
        <button className="bg-orange-600 hover:bg-orange-700 px-8 py-3 rounded-full font-medium transition transform hover:scale-105">
          Explore AI-powered solutions
        </button>
        <button className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-full font-medium transition">
          Book a Free Consultation
        </button>
      </div>
    </section>
  );
};

export default SolutionsSection;