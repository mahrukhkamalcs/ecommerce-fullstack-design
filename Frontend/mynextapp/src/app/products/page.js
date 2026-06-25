'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Error fetching products:', err));
  }, []);
  return (
    <>
      <Navbar />
      <div className="container py-4">
        {/* Breadcrumb */}
        <nav className="mb-3">
          <small className="text-muted">
            Home &gt; Clothing &gt; Men's Wear &gt; Summer Clothing
          </small>
        </nav>

        <div className="row">

          {/* Sidebar */}
          <div className="col-lg-3 mb-4">

            <div className="card border-0 shadow-sm">
              <div className="card-body">

                {/* Category */}
                <h6 className="fw-bold mb-3">
                  Category
                </h6>

                <ul className="list-unstyled">
                  <li className="mb-2">Mobile Accessory</li>
                  <li className="mb-2">Electronics</li>
                  <li className="mb-2">Smartphones</li>
                  <li className="mb-2">Modern Tech</li>

                  <li className="text-primary">
                    See All
                  </li>
                </ul>

                <hr />

                {/* Brands */}
                <h6 className="fw-bold mb-3">
                  Brands
                </h6>

                {[
                  'Samsung',
                  'Apple',
                  'Huawei',
                  'Pocco',
                  'Lenovo',
                ].map((brand) => (
                  <div
                    className="form-check mb-2"
                    key={brand}
                  >
                    <input
                      className="form-check-input"
                      type="checkbox"
                    />

                    <label className="form-check-label">
                      {brand}
                    </label>
                  </div>
                ))}

                <div className="text-primary mt-2">
                  See All
                </div>

                <hr />

                {/* Features */}
                <h6 className="fw-bold mb-3">
                  Features
                </h6>

                {[
                  'Metallic',
                  'Plastic Cover',
                  '8GB RAM',
                  'Super Power',
                  'Large Memory',
                ].map((feature) => (
                  <div
                    className="form-check mb-2"
                    key={feature}
                  >
                    <input
                      className="form-check-input"
                      type="checkbox"
                    />

                    <label className="form-check-label">
                      {feature}
                    </label>
                  </div>
                ))}

                <div className="text-primary mt-2">
                  See All
                </div>

                <hr />

                <h6 className="fw-bold">
                  Price Range
                </h6>

                <input
                  type="range"
                  className="form-range"
                />

                <hr />

                <h6 className="fw-bold">
                  Condition
                </h6>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="condition"
                    defaultChecked
                  />
                  <label className="form-check-label">
                    Any
                  </label>
                </div>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="condition"
                  />
                  <label className="form-check-label">
                    Refurbished
                  </label>
                </div>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="condition"
                  />
                  <label className="form-check-label">
                    Brand New
                  </label>
                </div>

                <hr />

                <h6 className="fw-bold">
                  Ratings
                </h6>

                <div className="text-warning">
                  ★★★★★
                </div>

                <div className="text-warning">
                  ★★★★☆
                </div>

                <div className="text-warning">
                  ★★★☆☆
                </div>

              </div>
            </div>

          </div>

          {/* Products */}
          <div className="col-lg-9">

            {/* Top Filter Bar */}
            <div className="card border-0 shadow-sm mb-3">
              <div className="card-body d-flex justify-content-between align-items-center flex-wrap">

                <div>
                  12,911 items in
                  <strong> Mobile Accessory</strong>
                </div>

                <div className="d-flex gap-2">

                  <button className="btn btn-outline-secondary btn-sm">
                    <i className="fas fa-th"></i>
                  </button>

                  <button className="btn btn-outline-secondary btn-sm">
                    <i className="fas fa-list"></i>
                  </button>

                </div>

              </div>
            </div>

            {/* Filter Tags */}
            <div className="mb-3">

              {[
                'Samsung',
                'Apple',
                'Pocco',
                'Metallic',
                '4 Star',
              ].map((tag) => (
                <span
                  key={tag}
                  className="badge bg-light text-dark border me-2 p-2"
                >
                  {tag}
                </span>
              ))}

            </div>

            {/* Product Grid */}
            <div className="row g-4">

              {products.map((product) => (
                <div
                  key={product.id}
                  className="col-12 col-md-6 col-lg-4"
                >
                  <Link
                    href={`/products/${product.id}`}
                    className="text-decoration-none text-dark"
                  >
                    <div className="card h-100 border-0 shadow-sm">

                      <div className="card-body">

                        <div className="text-center py-4">

                          <i
                            className={`fas ${product.icon} fa-5x text-primary`}
                          ></i>

                        </div>

                        <div className="d-flex justify-content-between">

                          <div>

                            <h5 className="fw-bold">
                              $99.50
                            </h5>

                            <small className="text-decoration-line-through text-muted">
                              $128.00
                            </small>

                          </div>

                          <button className="btn btn-light border">
                            <i className="far fa-heart"></i>
                          </button>

                        </div>

                        <div className="mt-2">
                          <span className="text-warning">
                            ★★★★★
                          </span>

                          <span className="text-muted ms-2">
                            7.5
                          </span>
                        </div>

                        <p className="mt-2 mb-0">
                          {product.name}
                        </p>

                      </div>

                    </div>
                  </Link>
                </div>
              ))}

            </div>

            {/* Pagination */}
            <div className="d-flex justify-content-end mt-4">

              <nav>
                <ul className="pagination">

                  <li className="page-item">
                    <a
                      className="page-link"
                      href="#"
                    >
                      1
                    </a>
                  </li>

                  <li className="page-item">
                    <a
                      className="page-link"
                      href="#"
                    >
                      2
                    </a>
                  </li>

                  <li className="page-item">
                    <a
                      className="page-link"
                      href="#"
                    >
                      3
                    </a>
                  </li>

                </ul>
              </nav>

            </div>

          </div>

        </div>

      </div>

      {/* Newsletter */}
      <section className="bg-light py-5">
        <div className="container text-center">

          <h3 className="fw-bold">
            Subscribe to our newsletter
          </h3>

          <p className="text-muted">
            Get daily news on upcoming offers
          </p>

          <div className="row justify-content-center">
            <div className="col-md-6">

              <div className="input-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                />

                <button className="btn btn-primary">
                  Subscribe
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}