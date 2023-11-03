import React, { Fragment } from "react";
import { motion } from "framer-motion";
import { LAYOUT, AboutPageBodyData } from "../../utils";

const isSmallScreen = window.innerWidth <= 1080; // Tailwind breakpoint for md
const animationInitialProps = isSmallScreen
  ? { opacity: 0 }
  : { opacity: 0, x: 100 };

const BodySection: React.FC = () => {
  return (
    <Fragment >
      <div className={LAYOUT}>
        {AboutPageBodyData.map((data, index) => (
          <motion.div
            initial={animationInitialProps}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.8 }}
            key={index}
            className={LAYOUT + "md:mt-20"}
          >
            <div className="grid grid-row lg:grid-cols-3 lg:py-10 ">
              <div className="flex flex-col col-span-2 py-8">
                <div className="text-slate-800 font-bold text-5xl py-1">
                  {data.title}
                </div>
                <div className="text-gray-600 text-md italic py-2">
                  {data.subTitle}
                </div>
              </div>
              <div className="text-slate-600 text-justify text-md">
                {data.description}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Fragment>
  );
};

export default BodySection;
