import { Fragment } from "react";
import { Route, Routes } from "react-router-dom";
import { MessengerChat, Navbar, ScrollToTop } from "./components";
import LandingPage from "./screens/LandingPage";
import Notfound from "./screens/404/Notfound";
import { NavItemsData } from "./utils";
import PrivacyPolicy from "./screens/PrivacyPolicy/PrivacyPolicy";

function App() {
  return (
    <Fragment>
      <MessengerChat />
      <Navbar NavItems={NavItemsData} />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </Fragment>
  );
}

export default App;
