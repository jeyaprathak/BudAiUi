import React from "react";
import touch from "../assets/touch.jpg"

const AmazingIdeasSection = () => {
  return (
    <section className="relative bg-black py-16 md:py-24">
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] bg-[size:18px_18px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
              AMAZING IDEAS MEET
            </h2>

            <h3 className="text-xl sm:text-2xl lg:text-3xl text-gray-400 mb-4">
              Artificial Intelligence
            </h3>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              It's true that AI can never replace human thinking. But a human who
              leverages the power of AI will definitely take over. And when AI
              gets into the hands of a creative marketing communications agency
              like Bud, the possibilities are infinite.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-orange-600 hover:bg-orange-700 px-6 py-3 rounded-full text-sm font-medium transition">
                Explore AI-powered services
              </button>

              <button className="border border-gray-300 hover:bg-white hover:text-black px-6 py-3 rounded-full text-sm font-medium transition">
                Book a Free Consultation
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE (SINGLE IMAGE ONLY) */}
          <div className="w-full">
            <img
              src={touch}
              alt="AI Human Robot"
              className="w-full rounded-xl shadow-2xl"
            />
          </div>
        </div>

        {/* BOTTOM TEXT */}
        <div className="mt-14 max-w-5xl mx-auto text-center">
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            <span className="text-white">Welcome to </span>
            <span className="font-semibold text-white">Bud AI World</span>
            <span className="text-white">
              , your one-stop destination for solutions that are inherently{" "}
            </span>
            <span className="text-orange-500 font-semibold">affordable</span>
            <span className="text-white">
              {" "}
              yet services that are outrageously{" "}
            </span>
            <span className="text-cyan-400 font-semibold">
              mind-blowing
            </span>
            <span className="text-white">
              . Get ready to push the bars of creative thinking and expand the
              limits of what is really possible! Gear up to embrace the future!
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AmazingIdeasSection;
