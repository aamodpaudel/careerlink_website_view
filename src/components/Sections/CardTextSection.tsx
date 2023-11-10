import React, { Fragment } from "react";
import { motion } from "framer-motion";
import {
  SECONDARY_TEXT_COLOR,
  ShadowColor,
  ShadowColorHover,
} from "../../utils";

interface CardData {
  title: string;
  description: string;
}
interface CardTextSectionProps {
  data: CardData[];
}
// hover:shadow-pink-200
const CardTextSection: React.FC<CardTextSectionProps> = ({ data }) => {
  return (
    <Fragment>
      {data.map((data, index) => {
        return (
          <motion.div
            key={index}
            initial={{ y: -50 }}
            whileHover={{ scale: 1.05 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, amount: 0.2 }}
            className={`flex flex-col rounded-md py-4 px-4 gap-2 my-6 shadow-xl ${ShadowColor} hover:${ShadowColorHover} mx-4`}
          >
            <div className={`text-xl font-semibold ${SECONDARY_TEXT_COLOR}`}>
              {data.title}
            </div>
            <div className="text-md text-slate-600">{data.description}</div>
          </motion.div>
        );
      })}
    </Fragment>
  );
};

export { CardTextSection };
