import React from "react";
// Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import Person1 from "../assets/images/person-1.png";

const Testimonials = ({
  style = { maxWidth: "80px", borderRadius: "50%" },
}) => {
  const testimonials = [
    {
      text: `“Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. 
              Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. 
              Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
              Integer convallis volutpat dui quis scelerisque.”`,
      name: "Maria Jones",
      role: "CEO, Co-Founder, XYZ Inc.",
      image: Person1,
    },
    {
      text: `“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.”`,
      name: "John Smith",
      role: "CTO, Example Corp.",
      image: Person1,
    },
    {
      text: `“Suspendisse potenti. Nulla facilisi. Donec sed odio dui. Praesent commodo cursus magna.”`,
      name: "Sarah Lee",
      role: "Marketing Head, ABC Ltd.",
      image: Person1,
    },
  ];

  return (
    <div className="testimonial-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-7 mx-auto text-center">
            <h2 className="section-title">Testimonials</h2>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="testimonial-slider-wrap text-center">
              <Swiper
                modules={[Navigation, Pagination, Scrollbar, A11y]}
                spaceBetween={30}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
              >
                {testimonials.map((t, index) => (
                  <SwiperSlide key={index}>
                    <div className="testimonial-block text-center">
                      <blockquote className="mb-5">
                        <p>{t.text}</p>
                      </blockquote>
                      <div className="author-info">
                        <div className="author-pic">
                          <img
                            src={t.image}
                            className="img-fluid"
                            alt={t.name}
                            style={style}
                          />
                        </div>
                        <h3 className="font-weight-bold">{t.name}</h3>
                        <span className="position d-block mb-3">{t.role}</span>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
