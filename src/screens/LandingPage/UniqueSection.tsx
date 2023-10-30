import React, { Fragment } from "react";
import { Headingtext, Strips } from "../../components";
import { LAYOUT, UniqueSectionData, careerlinkVideo } from "../../utils";
import { CardTextSection } from "../../components/Sections/CardTextSection";

const UniqueSection: React.FC = () => {
  return (
    <Fragment>
      <div className="flex flex-col items-center justify-center pt-12">
        <div className="text-center space-y-4 px-10 md:px-20 lg:px-40">
          <Headingtext
            title="We are Unique!"
            description="Unlike other social networking tools, our platform is guided from core values"
          />
        </div>
      </div>
      <div
        className={LAYOUT + "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-8"}
      >
        <CardTextSection data={UniqueSectionData} />
      </div>
      <div className="overflow-x-clip">
        <Strips />
      </div>

      <div className="flex flex-col items-center justify-center md:py-4">
        <video
          className="h-full w-full px-2 rounded-2xl md:w-8/12 md:-mt-96 z-10 xl:w-1/2 xl:mr-28"
          controls
        >
          <source src={careerlinkVideo} type="video/mp4" />
        </video>
      </div>
    </Fragment>
  );
};

export default UniqueSection;
