import React, { Fragment } from "react";
import { motion } from "framer-motion";
import { LAYOUT } from "../../utils";

const isSmallScreen = window.innerWidth <= 1080; // Tailwind breakpoint for md

const animationInitialProps = isSmallScreen
  ? { opacity: 0 }
  : {
      opacity: 0,
      x: 200,
    };

const animationFinalProps = isSmallScreen
  ? { opacity: 1 }
  : {
      opacity: 1,
      x: 0,
    };
const HeroSection: React.FC = () => {
  return (
    <Fragment>
      <div className={LAYOUT + "md:mt-20"}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4 }}
          viewport={{ once: true }}
          className="text-pink-600 font-bold text-[2.5rem] md:text-[3.5rem]"
        >
          Unveiling Our Journey <br />
          and Purpose
        </motion.div>
      </div>
      <div className="relative grid grid-cols-1 lg:grid-cols-5">
        <motion.div
          initial={animationInitialProps}
          animate={animationFinalProps}
          transition={{ duration: 0.8 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 lg:top lg:-translate-x-0 lg:-translate-y-0 bg-white lg:bottom-1/6 lg:left-2/3 lg:p-8 w-full lg:w-1/4 shadow-xl rounded-lg max-h-full"
        >
          <div className="text-pink-600 font-bold text-2xl mb-4">About Us</div>
          <div className="text-slate-600">
            CareerLink is a platform designed to help individuals in their
            career development journey. It offers a range of resources, tools,
            and services to support your professional growth. We are very
            unique.
          </div>
        </motion.div>
        <div
          className="col-span-4 bg-[url('../public/images/about-hero.png')] bg-no-repeat bg-cover bg-center w-full min-h-[75vh]"
          rel="preload"
        ></div>
        <div className="col-span-1 bg-pink-600 "></div>
      </div>
    </Fragment>
  );
};

export default HeroSection;
