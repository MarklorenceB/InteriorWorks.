import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const MainLayouts = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet /> {/* This is where Home/About/etc. will load */}
      </main>
      <Footer />
    </>
  );
};

export default MainLayouts;
