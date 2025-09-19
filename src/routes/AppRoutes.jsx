import { Routes, Route } from "react-router-dom";
import Explore from "../pages/Explore";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import Auth from "../pages/Auth";
import SwapInbox from "../pages/SwapInbox";
import About from "../pages/About";
import FAQs from "../pages/FAQs";
import Contact from "../pages/Contact";
import Privacy from "../pages/Privacy-Policy";
import Terms from "../pages/Terms";


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/inbox" element={<SwapInbox />} />
      <Route path="/about" element={<About />} />
      <Route path="/faqs" element={<FAQs />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      {/* <Route path="/privacy" element={<PrivacyPolicy />} /> */}
    </Routes>
  );
}
