import React from "react";
import { BandProps } from "../../types";
import { RightBand2Color } from "../../utils";
const RightBand2: React.FC<BandProps> = (props) => {
  const { color = RightBand2Color } = props;
  return (
    <svg width="605" height="157" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2.29939 92.9024L612.206 0.93606L613.793 64.9164L3.88701 156.883L2.29939 92.9024Z"
        fill={color}
      />
    </svg>
  );
};

export default RightBand2;
