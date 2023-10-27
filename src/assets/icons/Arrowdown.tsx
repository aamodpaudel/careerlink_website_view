import React from "react";
import { IconProps } from "../../types";
import { IconColor, IconHeight, IconWidth } from "../../utils";

const Arrowdown: React.FC<IconProps> = (props) => {
  const { width = IconWidth, height = IconHeight, color = IconColor } = props;
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M19 14L12 21M12 21L5 14M12 21L12 3"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Arrowdown;
