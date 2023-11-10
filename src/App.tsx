import { Fragment } from "react";
import { ToastContainer } from "react-toastify";
import { Route, Routes } from "react-router-dom";
import { Navbar, ScrollToTop } from "./components";
import LandingPage from "./screens/LandingPage";
import Notfound from "./screens/404/Notfound";
import ContactPage from "./screens/Contact";
import AboutPage from "./screens/About";
import FAQLanding from "./screens/FAQ";
import { NavItemsData } from "./utils";
import PrivacyPolicy from "./screens/PrivacyPolicy/PrivacyPolicy";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <Fragment>
      <ToastContainer />
      <Navbar NavItems={NavItemsData} />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage/>} />
        <Route path = "/faq" element={<FAQLanding/>} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </Fragment>
  );
}

export default App;
