import React from "react";
import { motion } from "framer-motion";
import { Headingtext } from "..";
import { iconCardData } from "../../types";

interface iconSectionProps {
  title: string;
  description: string;
  cardsData: iconCardData[];
}

const IconSection: React.FC<iconSectionProps> = (props) => {
  const { title, description, cardsData } = props;
  return (
    <div className="flex flex-col space-y-12 justify-center items-center">
      <div className="text-center space-y-4 max-w-screen-sm px-12">
        <Headingtext title={title} description={description} />
      </div>
      <div className="grid grid-flow-row grid-cols-1 md:grid-cols-2 lg:md:grid-cols-4 grid-rows-2 md:grid-rows-1 gap-6 w-full text-center p-8 md:p-8 lg:p-0">
        {cardsData.map((data, index) => {
          return (
            <motion.div
              initial={{ y: -50 }}
              whileInView={{ y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.2 }}
              key={index}
              className="p-10 md:px-4 md:py-10 flex flex-col max-w-sm md:w-full mx-auto break-all"
            >
              <div className="flex flex-row justify-center mb-6">
                {data.icon}
              </div>
              <h1 className="text-xl font-semibold mb-2 break-normal">
                {data.title}
              </h1>
              <p className="break-normal">{data.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export { IconSection };
