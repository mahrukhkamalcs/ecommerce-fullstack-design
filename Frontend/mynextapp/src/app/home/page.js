
'use client';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import DealsSection from '../components/DealsSection';
import RecommendedProducts from '../components/RecommendedProducts';
import ServicesSection from '../components/ServicesSection';
import Footer from '../components/Footer';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
fetch(
'http://localhost:5000/api/products/featured'
)
.then((res) => res.json())
.then((data) =>
setProducts(data)
);
}, []);
  return (
    <div
      className="bg-light"
      style={{
        minHeight: '100vh',
      }}
    >
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="container py-4">

        {/* Hero Section */}
        <HeroSection />

        {/* Deals & Offers */}
        <section className="mt-4">
          <DealsSection />
        </section>

        {/* Home & Outdoor */}
        <section className="mt-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="row align-items-center">

                <div className="col-lg-3 mb-3 mb-lg-0">
                  <div
                    className="rounded p-4 h-100"
                    style={{
                      background:
                        'linear-gradient(135deg,#FFF7E6,#FFE0B2)',
                    }}
                  >
                    <h4 className="fw-bold">
                      Home & Outdoor
                    </h4>

                    <p className="text-muted">
                      Furniture and decoration
                    </p>

                    <button className="btn btn-light">
                      Source Now
                    </button>
                  </div>
                </div>

                <div className="col-lg-9">
                  <div className="row g-3">

                    {[
                      'Soft Chairs',
                      'Kitchen Mixer',
                      'Blenders',
                      'Coffee Maker',
                      'Smart Watch',
                      'Home Appliance',
                      'Kitchen Dishes',
                      'Flower Pot',
                    ].map((item, index) => (
                      <div
                        className="col-6 col-md-3"
                        key={index}
                      >
                        <div className="card h-100 border">
                          <div className="card-body text-center">
                            <i className="fas fa-box fa-2x text-secondary mb-2"></i>

                            <h6>{item}</h6>

                            <small className="text-muted">
                              From $19
                            </small>
                          </div>
                        </div>
                      </div>
                    ))}

                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Electronics */}
        <section className="mt-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="row align-items-center">

                <div className="col-lg-3 mb-3 mb-lg-0">
                  <div
                    className="rounded p-4 h-100"
                    style={{
                      background:
                        'linear-gradient(135deg,#E3F2FD,#BBDEFB)',
                    }}
                  >
                    <h4 className="fw-bold">
                      Consumer Electronics
                    </h4>

                    <p className="text-muted">
                      Latest gadgets & devices
                    </p>

                    <button className="btn btn-light">
                      Source Now
                    </button>
                  </div>
                </div>

                <div className="col-lg-9">
                  <div className="row g-3">

                    {[
                      'Smart Watch',
                      'Camera',
                      'Headphones',
                      'Gaming Set',
                      'Laptop',
                      'Smartphone',
                      'Electric Kettle',
                      'Monitor',
                    ].map((item, index) => (
                      <div
                        className="col-6 col-md-3"
                        key={index}
                      >
                        <div className="card h-100 border">
                          <div className="card-body text-center">
                            <i className="fas fa-mobile-alt fa-2x text-primary mb-2"></i>

                            <h6>{item}</h6>

                            <small className="text-muted">
                              From $29
                            </small>
                          </div>
                        </div>
                      </div>
                    ))}

                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Supplier Banner */}
        <section className="mt-4">
          <div
            className="rounded p-5 text-white"
            style={{
              background:
                'linear-gradient(135deg,#0d6efd,#20c997)',
            }}
          >
            <div className="row align-items-center">

              <div className="col-lg-6 mb-4 mb-lg-0">
                <h2 className="fw-bold">
                  An easy way to send requests
                  to all suppliers
                </h2>

                <p>
                  Find products quickly and connect
                  with trusted suppliers worldwide.
                </p>
              </div>

              <div className="col-lg-6">
                <div className="card">
                  <div className="card-body">

                    <h5 className="mb-3 text-dark">
                      Send quote to suppliers
                    </h5>

                    <input
                      className="form-control mb-2"
                      placeholder="What item you need?"
                    />

                    <textarea
                      className="form-control mb-2"
                      rows="3"
                      placeholder="Type more details"
                    ></textarea>

                    <button className="btn btn-primary">
                      Send Inquiry
                    </button>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Recommended Products */}
        <section className="mt-5">
          <RecommendedProducts />
        </section>

        {/* Services */}
        <section className="mt-5">
          <ServicesSection />
        </section>

        {/* Newsletter */}
        <section className="mt-5">
          <div className="text-center py-5">

            <h3 className="fw-bold">
              Subscribe to our newsletter
            </h3>

            <p className="text-muted">
              Get daily news on upcoming offers
            </p>

            <div className="row justify-content-center">
              <div className="col-md-6">
                <div className="input-group">

                  <span className="input-group-text">
                    <i className="fas fa-envelope"></i>
                  </span>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email Address"
                  />

                  <button className="btn btn-primary">
                    Subscribe
                  </button>

                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}