
'use client';

import Link from 'next/link';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function HeroSection() {
  const categories = [
    'Automobiles',
    'Clothes & Wear',
    'Home Interiors',
    'Computer & Tech',
    'Tools & Equipment',
    'Sports & Outdoor',
    'Animal & Pets',
    'Machinery Tools',
    'More Categories',
  ];

  return (
    <section className="mt-3">
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="row g-3">

            {/* Left Sidebar */}
            <div className="col-lg-3">
              <div className="list-group">

                {categories.map((category, index) => (
                  <Link
                    key={index}
                    href="/products"
                    className="list-group-item list-group-item-action border-0"
                  >
                    {category}
                  </Link>
                ))}

              </div>
            </div>

            {/* Main Banner */}
            <div className="col-lg-6">

              <div
                className="rounded p-4 h-100 d-flex flex-column justify-content-center"
                style={{
                  minHeight: '350px',
                  background:
                    'linear-gradient(135deg,#DFF3FF,#B9E5FF)',
                }}
              >
                <p className="fs-5 mb-2">
                  Latest Trending
                </p>

                <h1 className="fw-bold display-6">
                  Electronic Items
                </h1>

                <p className="text-muted mb-4">
                  Discover premium quality products
                  at amazing prices.
                </p>

                <div>
                  <Link
                    href="/products"
                    className="btn btn-light fw-semibold px-4"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

            </div>

            {/* Right Side Cards */}
            <div className="col-lg-3">

              {/* User Card */}
              <div
                className="card border-0 mb-3"
                style={{
                  background: '#E7F3FF',
                }}
              >
                <div className="card-body text-center">

                  <div
                    className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                    }}
                  >
                    <i className="fas fa-user fa-lg"></i>
                  </div>

                  <h6 className="fw-bold">
                    Hi, User
                  </h6>

                  <p className="small text-muted">
                    Let's get started
                  </p>

                  <Link
                    href="/register"
                    className="btn btn-primary w-100 mb-2"
                  >
                    Join Now
                  </Link>

                  <Link
                    href="/login"
                    className="btn btn-outline-primary w-100"
                  >
                    Log In
                  </Link>

                </div>
              </div>

              {/* Offer Card */}
              <div
                className="card border-0 text-white mb-3"
                style={{
                  background: '#FF8A3D',
                }}
              >
                <div className="card-body">

                  <h6 className="fw-bold">
                    Get US $10 Off
                  </h6>

                  <p className="small mb-0">
                    On your first order
                  </p>

                </div>
              </div>

              {/* Quote Card */}
              <div
                className="card border-0 text-white"
                style={{
                  background: '#00B8D9',
                }}
              >
                <div className="card-body">

                  <h6 className="fw-bold">
                    Send Quotes
                  </h6>

                  <p className="small mb-0">
                    To suppliers quickly
                  </p>

                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

