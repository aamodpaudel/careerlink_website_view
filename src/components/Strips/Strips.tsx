import React from "react";
import {
  LeftBand1,
  LeftBand2,
  RightBand1,
  RightBand2,
  RightBand3,
} from "../../assets/icons";

const Strips: React.FC = () => {
  return (
    <div className=" hidden md: py-12 md:block md:mb-20 h-96">
      <div className="hidden md:block relative mt-16">
        <div className="absolute top-0 -right-96 md:-right-64 lg:-right-44 xl:-right-16">
          <RightBand1 />
        </div>
        <div className="absolute top-15 -right-96 md:-right-64 lg:-right-44 xl:-right-16">
          <RightBand2 />
        </div>
        <div className="absolute top-30 -right-96 md:-right-64 lg:-right-44 xl:-right-16">
          <RightBand3 />
        </div>
        <div className="absolute top-38 md:top-44 lg:top-52 xl:top-60 -left-48 lg:-left-16 xl:left-0">
          <LeftBand1 />
        </div>
        <div className="absolute top-52 md:top-58 lg:top-68 xl:top-76 -left-32 lg:-left-16 xl:left-0">
          <LeftBand2 />
        </div>
      </div>
    </div>
  );
};

export { Strips };
