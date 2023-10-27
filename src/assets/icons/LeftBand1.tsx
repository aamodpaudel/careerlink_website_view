import React from "react";
import { BandProps } from "../../types";
import { LeftBand1Color } from "../../utils";
const LeftBand1: React.FC<BandProps> = (props) => {
  const { color = LeftBand1Color } = props;
  return (
    <svg width="420" height="118" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M-0.997599 53.4329L419.023 1.08413L418.998 65.0841L-1.02323 117.433L-0.997599 53.4329Z"
        fill={color}
      />
    </svg>
  );
};

export default LeftBand1;
