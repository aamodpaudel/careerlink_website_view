import React, { Fragment } from "react";
import HeroSection from "./Herosection";
import Playbook from "./Playbook";
import Journey from "./Journey";
import Feature from "./Feature";
import Footer from "../Footer/Footer";
import Newsletter from "../NewsLetter/Newsletter";
import Organizations from "./Organizations";
import Testimonials from "./Testimonials";
import { FooterItemsData } from "../../utils";
import UniqueSection from "./UniqueSection";

const LandingPage: React.FC = () => {
  return (
    <Fragment>
      <HeroSection />
      <Playbook />
      <UniqueSection />
      <Feature />
      <Journey />
      <Organizations />
      <Newsletter />
      <Testimonials />
      <Footer FooterItems={FooterItemsData} />
    </Fragment>
  );
};

export default LandingPage;
