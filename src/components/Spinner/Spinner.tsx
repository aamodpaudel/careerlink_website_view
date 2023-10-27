import React, { Fragment } from "react";
import { motion } from "framer-motion";

import { LogoIcon } from "../../assets/icons";
import { LIGHT_BG_COLOR } from "../../utils";

const Spinner: React.FC = () => {
  return (
    <Fragment>
      <div
        className={`flex flex-col h-screen justify-center items-center ${LIGHT_BG_COLOR}`}
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 0.6, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 4 }}>
            <LogoIcon />
          </motion.div>
        </motion.div>
      </div>
    </Fragment>
  );
};

export { Spinner };
