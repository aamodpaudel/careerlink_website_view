import React from "react";
import { motion } from "framer-motion";
import { isOdd } from "../../utils/helpers";
import { SECONDARY_TEXT_COLOR } from "../../utils";

const isSmallScreen = window.innerWidth <= 640; // Tailwind breakpoint for sm

interface ImgTextSectionProps {
  data: {
    title: string;
    description: string;
    src: string;
  }[];
}

const rowDirectionClass = (x: number) => {
  if (isOdd(x)) {
    return "md:flex-row-reverse";
  }
  return "md:flex-row";
};

const animationInitialProps = isSmallScreen
  ? { opacity: 0, scale: 0.5 }
  : { opacity: 0, scale: 0.8, x: 100 };

const ImgTextSection: React.FC<ImgTextSectionProps> = (props) => {
  return props.data.map((data, index) => {
    return (
      <div key={index} className="flex flex-col w-full py-12">
        <div
          className={`flex flex-col items-center gap-8 justify-evenly pb-8 border-b border-b-slate-300 ${rowDirectionClass(
            index
          )}`}
        >
          <motion.img
            src={data.src}
            alt=""
            className="w-full md:w-4/12 rounded-xl md:rounded-2xl drop-shadow-2xl"
            initial={animationInitialProps}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.8 }}
          />
          <div className="flex flex-col items-start">
            <div
              className={`text-3xl xl:text-5xl font-semibold ${SECONDARY_TEXT_COLOR} p-4`}
            >
              {data.title}
            </div>
            <div className="text-base text-slate-600 px-4">
              {data.description}
            </div>
          </div>
        </div>
      </div>
    );
  });
};

export { ImgTextSection };
