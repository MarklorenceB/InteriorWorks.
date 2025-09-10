import React from "react";
import HeroBanner from "../components/HeroBanner";
import aboutImg from "../assets/images/couch.png"; // Add a relevant image for the About page
import WhychooseSection from "../components/WhychooseSection";
import Testimonials from "../components/Testimonials";

const About = () => {
  return (
    <>
      <HeroBanner
        title="About Us"
        spanTitle=""
        subtitle="We are passionate about crafting modern, stylish, and sustainable furniture that fits perfectly into your lifestyle."
        image={aboutImg} // you can keep couch.png if you don’t want a new one
      />
      <WhychooseSection />
      <Testimonials />
    </>
  );
};

export default About;
