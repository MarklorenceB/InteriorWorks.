import React from "react";
import product1 from "../assets/images/product-1.png";
import product2 from "../assets/images/product-2.png";
import product3 from "../assets/images/product-3.png";
import cross from "../assets/images/cross.svg";

const products = [
  {
    id: 1,
    name: "Product One",
    description: "This is the first product.",
    image: product1,
    price: "$50.00",
  },
  {
    id: 2,
    name: "Product Two",
    description: "Another great product.",
    image: product2,
    price: "$78.00",
  },
  {
    id: 3,
    name: "Product Three",
    description: "Ergonomic and stylish.",
    image: product3,
    price: "$43.00",
  },
];

const ProductSelection = () => {
  return (
    <div className="product-section">
      <div className="container">
        <div className="row">
          {/* Column 1 */}
          <div className="col-md-12 col-lg-3 mb-5 mb-lg-0">
            <h2 className="mb-4 section-title">
              Crafted with excellent material.
            </h2>
            <p className="mb-4">
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </p>
            <p>
              <a href="" className="btn">
                Explore
              </a>
            </p>
          </div>

          {/* Column 2 */}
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
        </div>
      </div>
    </div>
  );
};

export default ProductSelection;
