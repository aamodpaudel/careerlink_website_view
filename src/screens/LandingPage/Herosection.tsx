import React, { Fragment } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../../components";
import { LAYOUT, careerlinkURL } from "../../utils";

const HeroSection: React.FC = () => {
  return (
    <Fragment>
      <div
        className="md:mt-20 w-full min-h-screen bg-[url('../public/images/hero-bg.png')] bg-no-repeat bg-cover bg-center"
        rel="preload"
      >
        <div className="w-full min-h-screen backdrop-blur-[4px] bg-black bg-opacity-20">
          <div className={LAYOUT}>
            <motion.div
              className="flex flex-col items-start gap-10 md:pt-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="text-white font-bold text-[3rem] md:text-[4rem] w-full 2xl:w-4/12 leading-[4rem] md:leading-[5rem]">
                <span>
                  Build your <br /> career on your <br />
                  own terms.
                </span>
              </div>
              <div className="bg-black bg bg-opacity-30 px-2 md:py-4 rounded-md text-white text-2xl font-medium w-full md:w-1/2 2xl:w-4/12">
                <p>
                  Connect with the community, tools, and support you need for a
                  better way to build your career.
                </p>
                <br />
                <p>
                  If the traditional path doesn't fit who you are, it's time to
                  meet your people.
                </p>
              </div>
              <div className="md:mt-12 lg:mt-24">
                <Link to={careerlinkURL} target="_blank">
                  <Button size="large">Get Started</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default HeroSection;
