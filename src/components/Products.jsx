import React from "react";
import product1 from "../assets/images/product-1.png";
import product2 from "../assets/images/product-2.png";
import product3 from "../assets/images/product-3.png";
import cross from "../assets/images/cross.svg";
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

  {
    id: 4,
    name: "Nordic Chair",
    description:
      "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
    image: product1,
    price: "$50.00",
  },
];
const Products = () => {
  return (
    <>
      <div className="untree_co-section product-section before-footer-section">
        <div className="container">
          <div className="row">
            {products.map((products) => (
              <div
                className="col-12 col-md-4 col-lg-3 mb-5 mb-md-0"
                key={products.id}
              >
                <a className="product-item" href="">
                  <img
                    src={products.image}
                    alt={products.name}
                    className="img-fluid product-thumbnail"
                  />
                  <h3 className="product-title">{products.name}</h3>
                  <strong className="product-price">{products.price}</strong>
                  <span className="icon-cross">
                    <img src={cross} alt="Add to cart" className="img-fluid" />
                  </span>
                </a>
              </div>
            ))}

            {/* repeat the same structure for the other products... */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
