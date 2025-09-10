import React from "react";
import blog1 from "../assets/images/post-1.jpg";
import blog2 from "../assets/images/post-2.jpg";
import blog3 from "../assets/images/post-3.jpg";

import "../index.css";

const Blogs = ({
  SectionTitle = "Recent Blog",
  Linktitle = "View All Posts",
}) => {
  const blogs = [
    {
      id: 1,
      name: "Kristin Watson",
      description: "First Time Home Owner Ideas",
      image: blog1,
      date: "Dec 19, 2021",
    },
    {
      id: 2,
      name: "Robert Fox",
      description: "How To Keep Your Furniture Clean.",
      image: blog2,
      date: "Nov 19, 2021",
    },
    {
      id: 3,
      name: "Jane Doe",
      description: "Small Space Furniture Apartment Ideas",
      image: blog3,
      date: "Oct 19, 2021",
    },
  ];

  return (
    <div class="blog-section">
      <div class="container">
        <div class="row mb-5">
          <div class="col-md-6">
            <h2 class="section-title">{SectionTitle}</h2>
          </div>
          <div class="col-md-6 text-start text-md-end">
            <a href="#" class="more">
              {Linktitle}
            </a>
          </div>
        </div>

        <div class="row">
          {blogs.map((blogs) => (
            <div class="col-12 col-sm-6 col-md-4 mb-4 mb-md-0" key={blogs.id}>
              <div class="post-entry">
                <a href="#" class="post-thumbnail">
                  <img src={blogs.image} alt={blogs.name} class="img-fluid" />
                </a>
                <div class="post-content-entry">
                  <h3>
                    <a href="#">{blogs.description}</a>
                  </h3>
                  <div class="meta">
                    <span>
                      by{" "}
                      <a href="#" className="ml-5">
                        {blogs.name}
                      </a>
                    </span>
                    <span>
                      on <a href="#">{blogs.date}</a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
