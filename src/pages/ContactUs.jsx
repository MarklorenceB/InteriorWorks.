import React from "react";
import HeroBanner from "../components/HeroBanner";
import aboutImg from "../assets/images/couch.png"; // Add a relevant image for the Contact Us page
import Contact from "../components/Contact";
const ContactUs = () => {
  return (
    <>
      <HeroBanner
        title="Contact Us"
        spanTitle=""
        subtitle="We are passionate about crafting modern, stylish, and sustainable furniture that fits perfectly into your lifestyle."
        image={aboutImg} // you can keep couch.png if you don’t want a new one
      />

      <Contact />
    </>
  );
};

export default ContactUs;
