import React from "react";
import HeroBanner from "../components/HeroBanner";
import aboutImg from "../assets/images/couch.png";
import WhychooseSection from "../components/WhychooseSection";
import Testimonials from "../components/Testimonials";
const Services = () => {
  return (
    <>
      <HeroBanner
        title="Services"
        spanTitle=""
        subtitle="Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique."
        image={aboutImg} // you can keep couch.png if you don’t want a new one
      />
      <WhychooseSection />
      <Testimonials />
    </>
  );
};

export default Services;
