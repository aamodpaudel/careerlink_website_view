import React from "react";
import { Link } from "react-router-dom";
import { LAYOUT } from "../../utils";
import { LogoBW } from "../../assets/icons";
import { FooterItemsType } from "../../types";

interface FooterProps {
  FooterItems: FooterItemsType[];
}
const Footer: React.FC<FooterProps> = ({ FooterItems }) => {
  return (
    <div className={LAYOUT + "bg-black h-full md:h-48 lg:h-64"}>
      <div className="flex flex-col lg:mt-16">
        <div className="flex flex-col md:flex-row justify-between md:items-end items-center">
          <LogoBW />
          <div className="flex flex-col md:items-end items-center">
            {FooterItems.map((item, index) => {
              return (
                <Link
                  to={item.path}
                  key={index}
                  className="text-white text-sm py-2 md:py-1 pt-4 md:pt-0"
                >
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <hr className="w-full mt-6 opacity-30 " />
      <div className="flex flex-col items-center md:items-start">
        <p className="text-white text-sm py-4">
          © 2023 CareerLink, All Rights Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
