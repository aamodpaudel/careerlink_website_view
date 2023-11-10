import React, { ButtonHTMLAttributes, useState } from "react";
import { motion } from "framer-motion";
import { PRIMARY_COLOR } from "../../utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "small" | "medium" | "large";
  variant?: "primary" | "secondary";
  color?: string;
  type?: "button" | "submit" | "reset";
  onSubmit?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  size = "medium",
  variant = "primary",
  color = `${PRIMARY_COLOR} text-white`,
  type = "button",
  ...props
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const sizeClasses = {
    small: "h-10 px-3 py-2 text-base rounded-lg font-medium",
    medium: "h-12 px-5 py-2 text-base rounded-md font-semibold",
    large: "px-16 py-3 text-xl rounded-md font-semibold",
  }[size];
  const variantClasses = {
    primary: color,
    secondary:
      "bg-white border border-teal-600 text-teal-600 hover:bg-teal-700 hover:text-white",
  }[variant];

  const buttonClasses = `font-medium ${sizeClasses} ${variantClasses} ${
    isPressed ? "scale-95" : ""
  }`;

  const handleButtonClick = () => {
    setIsPressed(true);
    setTimeout(() => {
      setIsPressed(false);
    }, 200);
  };

  return (
    <motion.button
      className={buttonClasses + " " + props.className}
      onClick={handleButtonClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type={type}
      onSubmit={props.onSubmit}
    >
      {props.children}
    </motion.button>
  );
};

export { Button };
