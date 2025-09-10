import React from "react";
import HeroBanner from "./../components/HeroBanner";
import ProductSelection from "./../components/ProductSelection";
import WhychooseSection from "./../components/WhychooseSection";
import HelpSection from "./../components/HelpSection";
import PopularProducts from "./../components/PopularProducts";
import Testimonials from "./../components/Testimonials";
import Blogs from "./../components/Blogs";
const Home = () => {
  return (
    <>
      <HeroBanner />
      <ProductSelection />
      <WhychooseSection />
      <HelpSection />
      <PopularProducts />
      <Testimonials />
      <Blogs />
    </>
  );
};

export default Home;
