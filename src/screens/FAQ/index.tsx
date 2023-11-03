import React, { Fragment } from "react";
import FAQPage from "./FAQ";
import Newsletter from "../NewsLetter/Newsletter";
import Footer from "../Footer/Footer";
import { FooterItemsData } from "../../utils";

const FAQLanding: React.FC = () => {
  return (
    <Fragment>
      <FAQPage />
      <Newsletter />
      <Footer FooterItems={FooterItemsData} />
    </Fragment>
  );
};

export default FAQLanding;
