import React, { Fragment, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { Button } from "../../components";
import {
  LAYOUT,
  SECONDARY_TEXT_COLOR,
  LIGHT_BG_COLOR,
} from "../../utils/consts";
import { Cross, Hamburger, LogoColor } from "../../assets/icons";
import { NavItemsType } from "../../types";

interface NavbarProps {
  NavItems: NavItemsType[];
}
const Navbar: React.FC<NavbarProps> = ({ NavItems }) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const handleScroll = () => {
    setIsMenuOpen(false);
  };
  // hover:text-pink-600
  const renderNavLinks = (items: NavItemsType[]) => {
    return items.map((item, index) => (
      <NavLink
        to={item.path}
        key={index}
        className={({ isActive }) =>
          isActive
            ? `${SECONDARY_TEXT_COLOR} px-6 py-2 rounded-md font-semibold`
            : `hover:${SECONDARY_TEXT_COLOR} px-6 py-2 rounded-md font-semibold`
        }
      >
        {item.title}
      </NavLink>
    ));
  };

  const renderNavButtons = (items: NavItemsType[]) => {
    return items.map((item, index) => (
      <NavLink to={item.path} key={index}>
        <Button size="small">{item.title}</Button>
      </NavLink>
    ));
  };
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <Fragment>
      <div
        className={
          LAYOUT +
          "flex flex-row justify-between items-center md:fixed bg-white z-50 w-full border-b border-b-slate-300 rounded-b-md"
        }
      >
        <NavLink to="/">
          <div className="w-44 sm:w-30">
            <LogoColor />
          </div>
        </NavLink>
        <div className="flex-row items-center justify-center hidden md:block">
          {renderNavLinks(NavItems.filter((item) => item.type === "text"))}
          {renderNavButtons(NavItems.filter((item) => item.type === "button"))}
        </div>
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isMenuOpen ? <Cross /> : <Hamburger />}
          </button>
        </div>
      </div>
      <hr className=" border-1 border-slate-300 " />
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed z-40 md:hidden">
            <motion.div
              className={`md:absolute flex flex-col gap-8 justify-center items-center ${LIGHT_BG_COLOR} w-full rounded-b-xl`}
              onClick={toggleMenu}
              initial={{ height: "20vh", width: "100vw" }}
              animate={{ height: "40vh" }}
              exit={{ height: "20vh", opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {renderNavLinks(NavItems.filter((item) => item.type === "text"))}
              {renderNavButtons(
                NavItems.filter((item) => item.type === "button")
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Fragment>
  );
};

export { Navbar };
