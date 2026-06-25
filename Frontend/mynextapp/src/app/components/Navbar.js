
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const cart =
      JSON.parse(localStorage.getItem('cart')) || [];

    setCartCount(cart.length);
  }, []);

  return (
    <>
      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm">
        <div className="container">

          {/* Logo */}
          <Link
            href="/"
            className="navbar-brand fw-bold text-primary"
          >
            <i className="fas fa-shopping-bag me-2"></i>
            Brand
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="mainNavbar"
          >
            {/* Search */}
            <form className="d-flex flex-grow-1 mx-lg-4 my-3 my-lg-0">
              <input
                className="form-control"
                type="search"
                placeholder="Search products..."
              />

              <select className="form-select mx-2">
                <option>All Category</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Home</option>
              </select>

              <button
                className="btn btn-primary"
                type="submit"
              >
                Search
              </button>
            </form>

            {/* Icons */}
            <div className="d-flex gap-4 text-center">

              <Link
                href="/profile"
                className="text-decoration-none text-secondary"
              >
                <i className="fas fa-user d-block"></i>
                <small>Profile</small>
              </Link>

              <Link
                href="/messages"
                className="text-decoration-none text-secondary"
              >
                <i className="fas fa-comment d-block"></i>
                <small>Messages</small>
              </Link>

              <Link
                href="/orders"
                className="text-decoration-none text-secondary"
              >
                <i className="fas fa-heart d-block"></i>
                <small>Orders</small>
              </Link>


              <Link href="/cart" className="nav-link position-relative">

            <i className="fas fa-shopping-cart fs-4"></i>
            <small>My Cart</small>

            {cartCount > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              >
                {cartCount}
              </span>
            )}
           </Link>

            </div>
          </div>
        </div>
      </nav>

      {/* Secondary Navbar */}
      <div className="bg-white border-bottom">
        <div className="container">
          <div className="d-flex flex-wrap py-2 gap-4">

            <Link
              href="/products"
              className="text-decoration-none text-dark fw-semibold"
            >
              <i className="fas fa-bars me-2"></i>
              All Category
            </Link>

            <Link
              href="/offers"
              className="text-decoration-none text-dark"
            >
              Hot Offers
            </Link>

            <Link
              href="/gift-boxes"
              className="text-decoration-none text-dark"
            >
              Gift Boxes
            </Link>

            <Link
              href="/projects"
              className="text-decoration-none text-dark"
            >
              Projects
            </Link>

            <Link
              href="/listview"
              className="text-decoration-none text-dark"
            >
              Menu Items
            </Link>

            <Link
              href="/help"
              className="text-decoration-none text-dark"
            >
              Help
            </Link>

          </div>
        </div>
      </div>
    </>
  );
}
