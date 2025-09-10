import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <nav
      className="custom-navbar navbar navbar-expand-md navbar-dark bg-dark"
      aria-label="Furni navigation bar"
    >
      <div className="container">
        <Link className="navbar-brand" href="/">
          InteriorWorks<span>.</span>
        </Link>

        {/* Toggler button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setToggle(!toggle)}
          aria-controls="navbarsFurni"
          aria-expanded={toggle}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible menu */}
        <div
          className={`collapse navbar-collapse ${toggle ? "show" : ""}`}
          id="navbarsFurni"
        >
          <ul className="custom-navbar-nav navbar-nav ms-auto mb-2 mb-md-0">
            <li className="nav-item active">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="nav-link" to="shop">
                Shop
              </Link>
            </li>
            <li>
              <Link className="nav-link" to="about">
                About Us
              </Link>
            </li>
            <li>
              <Link className="nav-link" to="services">
                Services
              </Link>
            </li>
            <li>
              <Link className="nav-link" to="blogpage">
                Blog
              </Link>
            </li>
            <li>
              <Link className="nav-link" to="contact">
                Contact Us
              </Link>
            </li>
          </ul>

          <ul className="custom-navbar-cta navbar-nav mb-2 mb-md-0 ms-5">
            {/* Example user & cart icons */}
            {/* <li>
              <a className="nav-link" href="#">
                <img src="images/user.svg" alt="User" />
              </a>
            </li>
            <li>
              <a className="nav-link" href="cart.html">
                <img src="images/cart.svg" alt="Cart" />
              </a>
            </li> */}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
