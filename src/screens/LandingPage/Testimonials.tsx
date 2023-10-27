import React, { useEffect, useState } from "react";
import { Headingtext } from "../../components";
import { LAYOUT, TestimonialItems } from "../../utils";

const Testimonials: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const nextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % TestimonialItems.length);
  };
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  });

  return (
    <div id="features" className={LAYOUT + "mt-10 md:mt-0"}>
      <div className="flex flex-col xl:flex-row justify-center items-center ">
        <div className="text-center space-y-4 max-w-screen-sm px-12">
          <Headingtext
            title="Testimonials "
            description="Discover what our satisfied clients have to say about their experiences"
          />
        </div>
        <div
          className="overflow-hidden bg-white px-6 py-10 md:py-16 lg:px-8 ease-in-out duration-300"
          onClick={nextSlide}
        >
          <div className="mx-auto max-w-2xl lg:max-w-4xl">
            <img
              className="mx-auto h-12"
              src={TestimonialItems[currentSlide].logo}
              alt=""
            />
            <div className="mt-10">
              <div className="text-center text-xl font-semibold leading-8 text-gray-900 sm:text-2xl sm:leading-9">
                <p>{TestimonialItems[currentSlide].description}</p>
              </div>
              <div className="mt-10">
                <img
                  className="mx-auto h-10 w-10 rounded-full"
                  src={TestimonialItems[currentSlide].profilePicture}
                  alt=""
                />
                <div className="mt-4 flex flex-col items-center justify-center space-x-3 text-base">
                  <div className="font-semibold text-gray-900">
                    {TestimonialItems[currentSlide].name}
                  </div>
                  <div className="text-gray-600">
                    {TestimonialItems[currentSlide].position}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
