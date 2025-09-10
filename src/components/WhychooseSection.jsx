import React from "react";
import truckIcon from "../assets/images/truck.svg";
import bagIcon from "../assets/images/bag.svg";
import supportIcon from "../assets/images/support.svg";
import returnIcon from "../assets/images/return.svg";
import whyImage from "../assets/images/why-choose-us-img.jpg";

const features = [
  {
    id: 1,
    icon: truckIcon,
    title: "Fast & Free Shipping",
    description:
      "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    id: 2,
    icon: bagIcon,
    title: "Easy to Shop",
    description:
      "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    id: 3,
    icon: supportIcon,
    title: "24/7 Support",
    description:
      "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    id: 4,
    icon: returnIcon,
    title: "Hassle Free Returns",
    description:
      "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
];

const WhychooseSection = () => {
  return (
    <div className="why-choose-section">
      <div className="container">
        <div className="row justify-content-between">
          {/* Left Column */}
          <div className="col-lg-6">
            <h2 className="section-title">Why Choose Us</h2>
            <p>
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </p>

            <div className="row my-5">
              {features.map((feature) => (
                <div className="col-6 col-md-6" key={feature.id}>
                  <div className="feature">
                    <div className="icon">
                      <img
                        src={feature.icon}
                        alt={feature.title}
                        className="img-fluid"
                      />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Image) */}
          <div className="col-lg-5">
            <div className="img-wrap">
              <img src={whyImage} alt="Why Choose Us" className="img-fluid" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhychooseSection;
