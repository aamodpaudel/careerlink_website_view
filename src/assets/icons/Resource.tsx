import React from "react";
import { IconProps } from "../../types";
import { IconColor, IconHeight, IconWidth } from "../../utils";

const Resource: React.FC<IconProps> = (props) => {
  const { width = IconWidth, height = IconHeight, color = IconColor } = props;
  return (
    <svg width={width} height={height} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12.6956 0.606677H2.44564C2.03914 0.570761 1.63351 0.682863 1.31465 0.919247C0.995786 1.15563 0.788723 1.49774 0.737305 1.87312V38.6001H14.404V1.87312C14.3526 1.49774 14.1455 1.15563 13.8266 0.919247C13.5078 0.682863 13.1021 0.570761 12.6956 0.606677Z"
        fill={color}
      />
      <path
        d="M41.7377 36.2131L32.1303 13.3421C32.0657 13.1887 31.9684 13.0482 31.8437 12.9287C31.719 12.8092 31.5695 12.7131 31.4037 12.6458C31.2378 12.5784 31.0589 12.5413 30.8772 12.5364C30.6955 12.5315 30.5144 12.559 30.3444 12.6173L25.4438 14.342V8.60549C25.4438 8.27403 25.298 7.95614 25.0384 7.72176C24.7787 7.48739 24.4266 7.35571 24.0595 7.35571H17.1377V38.6002H25.4438V15.7167L35.0374 38.6002L41.7377 36.2131Z"
        fill={color}
      />
    </svg>
  );
};

export default Resource;
