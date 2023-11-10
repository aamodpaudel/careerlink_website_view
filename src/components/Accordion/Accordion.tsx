import React, { Fragment, useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus } from "../../assets/icons";

interface AccordionProps {
  index: number;
  question: string;
  answer: string;
}
const Accordion: React.FC<AccordionProps> = ({ index, question, answer }) => {
  const [active, setActive] = useState<number | null>(null);
  const handleToggle = (index: number | null) => {
    setActive(active === index ? null : index);
  };
  return (
    <Fragment>
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="py-6 w-full border-b border-slate-200"
      >
        <div className="flex flex-col">
          <div className="flex justify-between items-center gap-3 my-2">
            <p
              className={`text-xl font-bold cursor-pointer ${
                active === index ? "text-pink-600 " : "text-slate-800"
              }`}
              onClick={() => handleToggle(index)}
            >
              {question}
            </p>
            <div onClick={() => handleToggle(index)} className="cursor-pointer">
              {active === index ? <Minus /> : <Plus />}
            </div>
          </div>
        </div>
        <motion.div
          initial={{ height: 0, overflowY: "hidden" }}
          animate={{ height: active === index ? "auto" : 0 }}
          exit={{ height: 0 }}
          transition={{ duration: 0.5 }}
          className="text-slate-800 text-lg w-full pr-8 cursor-pointer"
        >
          {answer}
        </motion.div>
      </motion.div>
    </Fragment>
  );
};

export default Accordion;
