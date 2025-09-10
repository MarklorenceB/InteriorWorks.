import React from "react";
import Image from "../assets/images/couch.png";

const HeroBanner = ({
  title = "Modern Interior",
  spanTitle = "Design Studio",
  subtitle = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Obcaecati sunt dolores deleniti inventore quaerat mollitia?",
}) => {
  return (
    <div className="hero">
      <div className="container">
        <div className="row justify-content-between">
          <div className="col-lg-5">
            <div className="intro-excerpt">
              <h1>
                {title}
                <span className="d-block"> {spanTitle} </span>
              </h1>
              <p className="mb-4">{subtitle}</p>
              <p>
                <a href="#" className="btn btn-secondary me-2">
                  Shop Now
                </a>
                <a href="#" className="btn btn-white-outline">
                  Explore
                </a>
              </p>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="hero-img-wrap">
              <img src={Image} alt="Hero Banner" className="img-fluid" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
