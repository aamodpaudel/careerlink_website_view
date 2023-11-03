import React, { Fragment } from "react";
import HeroSection from "./HeroSection";
import BodySection from "./BodySection";
import Journey from "./Journey";
import Footer from "../Footer/Footer";
import { FooterItemsData } from "../../utils";

const AboutPage: React.FC = () => {
  return <Fragment>
    <HeroSection/>
    <BodySection/>
    <Journey/>
    <Footer FooterItems={FooterItemsData}/>
  </Fragment>;
};

export default AboutPage;
