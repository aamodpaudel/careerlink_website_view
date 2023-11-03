import React, { Fragment } from "react";
import Contact from "./Contact";
import Newsletter from "../NewsLetter/Newsletter";
import Footer from "../Footer/Footer";
import { FooterItemsData } from "../../utils";

const ContactPage: React.FC = () => {
  return <Fragment>
    <Contact/>
    <Newsletter/>
    <Footer FooterItems={FooterItemsData}/>
  </Fragment>;
};

export default ContactPage;
