import React from "react";
import { BandProps } from "../../types";
import { RightBand3Color } from "../../utils";
const RightBand3: React.FC<BandProps> = (props) => {
  const { color = RightBand3Color } = props;
  return (
    <svg width="409" height="131" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1.71883 66.235L419.775 1.24127e-05L421.87 63.9657L3.81349 130.201L1.71883 66.235Z"
        fill={color}
      />
    </svg>
  );
};

export default RightBand3;
