import React from "react";
import stawberry from "../assets/stawberry.jpg";
import caneberry from "../assets/caneberry.jpg";

const PortfolioSection = () => {
  return (
    <section className="relative bg-black py-16">
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] bg-[size:18px_18px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] items-center">

          {/* LEFT TEXT */}
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-semibold leading-snug">
              Turning creatives into
            </h2>

            <p className="mt-2 text-gray-400 text-base sm:text-lg max-w-sm mx-auto lg:mx-0">
              immersive experiences{" "}
              <span className="text-orange-500">through AI</span>
            </p>
          </div>

          {/* RIGHT IMAGES */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            
            {/* IMAGE 1 */}
            <div className="w-[200px] sm:w-[240px] lg:w-[280px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl mx-auto sm:mx-0">
              <img
                src={stawberry}
                alt="Strawberry"
                className="w-full h-full object-cover"
              />
            </div>

            {/* IMAGE 2 */}
            <div className="w-[200px] sm:w-[240px] lg:w-[280px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl mx-auto sm:mx-0">
              <img
                src={caneberry}
                alt="Cranberry"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
