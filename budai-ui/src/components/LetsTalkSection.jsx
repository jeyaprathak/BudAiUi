import React from 'react';

const LetsTalkSection = () => {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto bg-gradient-to-br from-orange-950/40 to-yellow-950/40 rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden border border-orange-500/20">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-radial from-orange-500/10 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 blur-[100px] rounded-full"></div>
        
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
          {/* Robot/TV Character */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gradient-to-br from-orange-600 to-red-700 rounded-3xl flex flex-col items-center justify-center transform -rotate-6 hover:rotate-0 transition-transform duration-500 shadow-2xl shadow-orange-500/50">
                {/* TV Screen Face */}
                <div className="w-32 h-24 md:w-40 md:h-32 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-2xl mb-4 flex items-center justify-center">
                  <div className="flex space-x-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full"></div>
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full"></div>
                  </div>
                </div>
                {/* Robot Body Details */}
                <div className="space-y-2">
                  <div className="w-16 h-2 bg-yellow-400 rounded-full mx-auto"></div>
                  <div className="w-12 h-2 bg-yellow-400 rounded-full mx-auto"></div>
                </div>
              </div>
              {/* Glow Effect */}
              <div className="absolute inset-0 w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-orange-500/30 blur-2xl rounded-full -z-10"></div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Let's Talk <span className="text-orange-500">AI</span>
            </h2>
            <p className="text-gray-300 mb-8 text-base md:text-lg leading-relaxed">
              Curious about how AI can transform your brand? Let's talk. No jargon. No bs. Just humans who know how to make AI work for you.
            </p>
            <button className="bg-orange-600 hover:bg-orange-700 px-8 py-3 md:px-10 md:py-4 rounded-full font-medium text-lg transition transform hover:scale-105 shadow-lg shadow-orange-500/50">
              Get in touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LetsTalkSection;