import React from "react";
import product1 from "../assets/images/product-1.png";
import product2 from "../assets/images/product-2.png";
import product3 from "../assets/images/product-3.png";

const products = [
  {
    id: 1,
    name: "Nordic Chair",
    description:
      "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
    image: product1,
    price: "$50.00",
  },
  {
    id: 2,
    name: "Kruzo Aero Chair",
    description:
      "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio ",
    image: product2,
    price: "$78.00",
  },
  {
    id: 3,
    name: "Ergonomic Chair",
    description:
      "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
    image: product3,
    price: "$43.00",
  },
];
const PopularProducts = () => {
  return (
    <div className="popular-product">
      <div className="container">
        <div className="row">
          {products.map((products) => (
            <div
              className="col-12 col-md-6 col-lg-4 mb-4 mb-lg-0"
              key={products.id}
            >
              <div className="product-item-sm d-flex">
                <div className="thumbnail">
                  <img
                    src={products.image}
                    alt={products.name}
                    className="img-fluid"
                  />
                </div>
                <div className="pt-3">
                  <h3>Nordic Chair</h3>
                  <p>
                    Donec facilisis quam ut purus rutrum lobortis. Donec vitae
                    odio{" "}
                  </p>
                  <p>
                    <a href="#">Read More</a>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularProducts;
