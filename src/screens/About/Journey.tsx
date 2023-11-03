import React, { Fragment } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components";
import { LogoIcon } from "../../assets/icons";
import { LAYOUT, NEWSLETTER_COLOR, careerlinkURL } from "../../utils";

const Journey: React.FC = () => {
  return (
    <Fragment>
      <div className={LAYOUT + `opacity-80 mt-4 ${NEWSLETTER_COLOR}`}>
        <div className="flex flex-row justify-between">
          <div className="flex flex-col md:mt-8">
            <span className="text-white text-2xl font-bold md:text-3xl lg:text-4xl lg:py-4 xl:text-5xl">
              Start Your Journey Today.
            </span>
            <span className="text-white text-md lg:text-xl lg:w-10/12 py-2">
              We invite you to join us on this journey, to explore uncharted
              territory and to redefine success on your own terms. Your career
              is our shared adventure, and together, we'll make it
              extraordinary.
            </span>
            <Link to={careerlinkURL} target="_blank" className="mt-8">
              <Button
                size="medium"
                color="bg-black text-white"
                className="w-44"
              >
                Get Started
              </Button>
            </Link>
          </div>
          <div className="hidden lg:block lg:-mt-3">
            <LogoIcon/>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Journey;
