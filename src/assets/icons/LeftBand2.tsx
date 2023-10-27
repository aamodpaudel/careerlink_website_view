import React from "react";
import { BandProps } from "../../types";
import { LeftBand2Color } from "../../utils";
const LeftBand2: React.FC<BandProps> = (props) => {
  const { color = LeftBand2Color } = props;
  return (
    <svg width="272" height="134" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M-0.306442 52.6658L271.64 18.2154L267.301 82.334L-0.306442 116L-0.306442 52.6658Z"
        fill={color}
      />
    </svg>
  );
};

export default LeftBand2;
