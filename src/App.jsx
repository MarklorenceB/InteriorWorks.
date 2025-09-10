import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Services from "./pages/Services";
import BlogsPage from "./pages/BlogsPage";
import ContactUs from "./pages/ContactUs";

import "./assets/style.css";
import MainLayouts from "./layouts/MainLayouts";

function App() {
  return (
    <Router>
      <Routes>
        {/* Parent route with layout */}
        <Route path="/" element={<MainLayouts />}>
          {/* Default (index) route inside MainLayouts */}
          <Route index element={<Home />} />
          <Route path="Shop" element={<Shop />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="blogpage" element={<BlogsPage />} />
          <Route path="contact" element={<ContactUs />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
