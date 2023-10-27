import React from "react";
import { BandProps } from "../../types";
import { RightBand1Color } from "../../utils";

const RightBand1: React.FC<BandProps> = (props) => {
  const { color = RightBand1Color } = props;
  return (
    <svg width="420" height="127" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1.88581 62.8259L420.584 0.778178L422.038 64.7617L3.34018 126.809L1.88581 62.8259Z"
        fill={color}
      />
    </svg>
  );
};

export default RightBand1;
