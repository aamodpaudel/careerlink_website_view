import React, { Fragment } from "react";
import { Link } from "react-router-dom";
import { Headingtext, Button } from "../../components";
import { Arrowdown } from "../../assets/icons";
import {
  careerlinkURL,
  GradientColorfrom,
  GradientColorto,
  LAYOUT,
  SECONDARY_TEXT_COLOR,
} from "../../utils";
const Playbook: React.FC = () => {
  return (
    <Fragment>
      <div
        className={
          LAYOUT +
          `md:mb-14 bg-gradient-to-tl ${GradientColorfrom} via-white ${GradientColorto} pt-16 pb-16`
        }
      >
        <div className="flex flex-col items-center justify-center">
          <div className="text-center space-y-4 px-10 md:px-20 lg:px-40">
            <Headingtext
              title="Get Your Personalized Career Playbook"
              description="Are you ready to take the first step towards a brighter career future? We've got just the tool to help you navigate the path to success. With our free Career GPS tool, you'll receive a personalized career playbook that's tailored to your unique journey."
            />
          </div>
        </div>
        <div className="lg:flex-1 space-x-8 mt-12 text-center px-4">
          <Link to={careerlinkURL + "careergps"} target="_blank">
            <Button size="large">Try CareerGPS</Button>
          </Link>
          <a
            className={`cursor-pointer py-3 px-12 text-xl ${SECONDARY_TEXT_COLOR} rounded-lg inline-flex mt-8 scroll-smooth`}
            href="#journey"
          >
            Learn More
            <span className="h-6 w-6 ml-4 -mb-3 animate-bounce">
              <Arrowdown />
            </span>
          </a>
        </div>
      </div>
    </Fragment>
  );
};

export default Playbook;
