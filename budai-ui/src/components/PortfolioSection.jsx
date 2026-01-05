import React from "react";
import stawberry from "../assets/stawberry.jpg";
import caneberry from "../assets/caneberry.jpg";

const PortfolioSection = () => {
  return (
    <section className="relative bg-black py-16">
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] bg-[size:18px_18px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-center">
          
          {/* LEFT TEXT */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold leading-snug">
              Turning creatives into
            </h2>

            <p className="mt-2 text-gray-400 text-lg max-w-sm">
              immersive experiences{" "}
              <span className="text-orange-500">through AI</span>
            </p>
          </div>

          {/* RIGHT IMAGES */}
          <div className="flex gap-6 justify-start">
            
            {/* IMAGE 1 */}
            <div className="relative w-[220px] sm:w-[260px] lg:w-[280px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
              <img
                src={stawberry}
                alt="Strawberry"
                className="w-full h-full object-cover"
              />
            </div>

            {/* IMAGE 2 */}
            <div className="relative w-[220px] sm:w-[260px] lg:w-[280px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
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
