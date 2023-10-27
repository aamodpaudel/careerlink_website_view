import React from "react";
import { LAYOUT, herosectionJourneyData } from "../../utils";
import { Headingtext, ImgTextSection } from "../../components";

const Journey: React.FC = () => {
  return (
    <div id = "journey" className={LAYOUT + "mt-20 md:mb-14 lg:mt-40"}>
      <div className="flex flex-col items-center justify-center">
        <div className="text-center space-y-4 px-10 pb-12 lg:px-40">
          <Headingtext
            title="The Journey"
            description="CareerLink is the world's only comprehensive platform dedicated to building and enhancing careers. While other professional networks like LinkedIn on professional connections, we go beyond networking – we're here to help you truly build your career. Think of us as your career catapult, propelling you towards your goals. We are very unique; there is nothing like us today!"
          />
        </div>
        <ImgTextSection data = {herosectionJourneyData}/>
      </div>
    </div>
  );
};

export default Journey;
