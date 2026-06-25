'use client';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

import Link from 'next/link';

export default function OnboardingPage() {
  return (
    <div className="bg-light min-vh-100">

      {/* Navbar */}

      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">

          <Link
            href="/"
            className="navbar-brand fw-bold text-primary fs-3"
          >
            <i className="fas fa-shopping-bag me-2"></i>
            ShopEase
          </Link>

          <div>

            <Link
              href="/login"
              className="btn btn-outline-primary me-2"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="btn btn-primary"
            >
              Register
            </Link>

          </div>

        </div>
      </nav>

      {/* Hero Section */}

      <div className="container py-5">

        <div className="row align-items-center min-vh-75">

          <div className="col-lg-6">

            <span className="badge bg-primary mb-3 fs-6">
              #1 Ecommerce Platform
            </span>

            <h1
              className="fw-bold mb-4"
              style={{ fontSize: '3.5rem' }}
            >
              Discover Amazing
              <span className="text-primary">
                {' '}Products
              </span>
              <br />
              At Best Prices
            </h1>

            <p className="lead text-muted mb-4">
              Shop from thousands of products,
              explore trending collections,
              save favorites, and enjoy a seamless
              online shopping experience.
            </p>

            <div>

              <Link
                href="/login"
                className="btn btn-primary btn-lg me-3"
              >
                <i className="fas fa-right-to-bracket me-2"></i>
                Get Started
              </Link>


             <Link
    href="/adminLogin"
    className="btn btn-outline-dark me-2"
  >
    <i className="fas fa-user-shield me-1"></i>
    Admin Login
  </Link>
  
              <Link
                href="/register"
                className="btn btn-outline-dark btn-lg"
              >
                <i className="fas fa-user-plus me-2"></i>
                Create Account
              </Link>

            </div>

          </div>

          <div className="col-lg-6 text-center">

            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800"
              alt="Shopping"
              className="img-fluid rounded-4 shadow-lg"
            />

          </div>

        </div>

      </div>

      {/* Features */}

      <div className="container py-5">

        <div className="text-center mb-5">

          <h2 className="fw-bold">
            Why Choose ShopEase?
          </h2>

          <p className="text-muted">
            Everything you need for a great shopping experience
          </p>

        </div>

        <div className="row g-4">

          <div className="col-md-4">

            <div className="card border-0 shadow h-100">

              <div className="card-body text-center p-4">

                <i className="fas fa-truck-fast text-primary fa-3x mb-3"></i>

                <h4>Fast Delivery</h4>

                <p className="text-muted">
                  Get your orders delivered quickly
                  and safely at your doorstep.
                </p>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card border-0 shadow h-100">

              <div className="card-body text-center p-4">

                <i className="fas fa-shield-halved text-success fa-3x mb-3"></i>

                <h4>Secure Shopping</h4>

                <p className="text-muted">
                  Your payments and personal data
                  are protected with top security.
                </p>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card border-0 shadow h-100">

              <div className="card-body text-center p-4">

                <i className="fas fa-star text-warning fa-3x mb-3"></i>

                <h4>Top Rated Products</h4>

                <p className="text-muted">
                  Browse thousands of quality
                  products trusted by customers.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Statistics */}

      <div className="bg-primary text-white py-5 mt-5">

        <div className="container">

          <div className="row text-center">

            <div className="col-md-3">
              <h1>10K+</h1>
              <p>Products</p>
            </div>

            <div className="col-md-3">
              <h1>5K+</h1>
              <p>Customers</p>
            </div>

            <div className="col-md-3">
              <h1>500+</h1>
              <p>Brands</p>
            </div>

            <div className="col-md-3">
              <h1>99%</h1>
              <p>Happy Clients</p>
            </div>

          </div>

        </div>

      </div>

      {/* CTA Section */}

      <div className="container py-5 text-center">

        <h2 className="fw-bold mb-3">
          Ready To Start Shopping?
        </h2>

        <p className="text-muted mb-4">
          Join thousands of customers today.
        </p>

        <Link
          href="/login"
          className="btn btn-primary btn-lg px-5"
        >
          <i className="fas fa-arrow-right me-2"></i>
          Continue To Login
        </Link>

      </div>

      {/* Footer */}

      <footer className="bg-dark text-white py-4">

        <div className="container text-center">

          <h5>
            <i className="fas fa-shopping-bag me-2"></i>
            ShopEase
          </h5>

          <p className="mb-0">
            © 2026 ShopEase Ecommerce Platform
          </p>

        </div>

      </footer>

    </div>
  );
}