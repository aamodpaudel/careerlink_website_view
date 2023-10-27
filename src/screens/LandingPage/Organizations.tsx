import React from "react";
import { Headingtext, ImgMarquee } from "../../components";
import { LAYOUT, orgImages } from "../../utils";

const Organizations: React.FC = () => {
  return (
    <div id="organizations" className={LAYOUT + "md:mb-20 md:mt-20"}>
      <div className="flex flex-col space-y-12 justify-center items-center">
        <div className="text-center space-y-4 px-12">
          <Headingtext
            title="Trusted by the most innovative Organizations"
            description="Empowering visionary companies to pioneer the future of their industries"
          />
        </div>
        <div className="flex flex-row h-16 items-center justify-center gap-12">
          <ImgMarquee images={orgImages} />
        </div>
      </div>
    </div>
  );
};

export default Organizations;
