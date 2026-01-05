import React from 'react';

const WhyChooseSection = () => {
  const reasons = [
    {
      icon: '🤝',
      title: 'Human-first approach',
      desc: 'Even in the age of AI, Bud AI World values the human touch. Our algorithm, the human side, help the AI work better.'
    },
    {
      icon: '🎯',
      title: 'Expert legacy',
      desc: 'Two decades of marketing and communications experience. Bud AI is not a newcomer but an AI-led firm.'
    },
    {
      icon: '💰',
      title: 'Affordable intelligence',
      desc: 'AI gives faster turnaround at a fraction of the cost of old-fashioned traditional ad agencies or hiring freelancers in-house with AI.'
    },
    {
      icon: '🚀',
      title: 'Future-ready mindset',
      desc: 'We learn Future trends, but it is now! We are on the edge of the dynamic platform changes, and we need our clients future-ready.'
    }
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-black">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3">
          WHY
        </h2>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl text-gray-400 mb-6">
          BUD AI World?
        </h3>
        <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
          Being in the field for over 15 years, we've mastered the art of artificial intelligence in marketing. Unlike other marketing agencies, we don't just walk with AI, we redefine how marketing works with it.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {reasons.map((item, idx) => (
          <div key={idx} className="text-center group">
            <div className="text-6xl md:text-7xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
            <h4 className="text-xl md:text-2xl font-bold mb-4">{item.title}</h4>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-12 md:mt-16">
        <button className="bg-orange-600 hover:bg-orange-700 px-10 py-4 rounded-full text-lg font-medium transition transform hover:scale-105 shadow-lg shadow-orange-500/50">
          Book a consultation now
        </button>
      </div>
    </section>
  );
};

export default WhyChooseSection;