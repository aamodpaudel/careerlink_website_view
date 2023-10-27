import React from "react";
import { motion } from "framer-motion";

const isSmallScreen = window.innerWidth <= 640;

interface HeadingtextProps {
  title: string;
  description: string;
}
const animationViewPort = isSmallScreen
  ? { once: true, amount: 0.4 }
  : { once: true, amount: 0.8 };

const Headingtext: React.FC<HeadingtextProps> = (props) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      viewport={animationViewPort}
    >
      <h1 className="text-4xl md:text-5xl font-bold">{props.title}</h1>
      <p className="text-lg text-slate-600 pt-4">{props.description}</p>
    </motion.div>
  );
};

export { Headingtext };
