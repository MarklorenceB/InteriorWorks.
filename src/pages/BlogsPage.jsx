import React from "react";
import HeroBanner from "../components/HeroBanner";
import aboutImg from "../assets/images/couch.png";
import Blogs from "../components/Blogs";
import Testimonials from "../components/Testimonials";
const BlogsPage = () => {
  return (
    <>
      <HeroBanner
        title="Blogs"
        spanTitle=""
        subtitle="We are passionate about crafting modern, stylish, and sustainable furniture that fits perfectly into your lifestyle."
        image={aboutImg} // you can keep couch.png if you don’t want a new one
      />
      <Blogs Linktitle="" SectionTitle="" />
      <Testimonials />
    </>
  );
};

export default BlogsPage;
