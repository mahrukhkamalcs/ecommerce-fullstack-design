 'use client';

import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function ListViewPage() {
  const products = [
    {
      id: 1,
      name: 'Canon Camera EOS 2000',
      price: '$998.00',
      image: 'fa-mobile-alt',
    },
    {
      id: 2,
      name: 'GoPro HERO 4K Camera',
      price: '$998.00',
      image: 'fa-camera',
    },
    {
      id: 3,
      name: 'Xiaomi Tablet Pro',
      price: '$998.00',
      image: 'fa-tablet-alt',
    },
    {
      id: 4,
      name: 'Gaming Laptop',
      price: '$998.00',
      image: 'fa-laptop',
    },
    {
      id: 5,
      name: 'Smart Watch',
      price: '$998.00',
      image: 'fa-clock',
    },
    {
      id: 6,
      name: 'Wireless Headphones',
      price: '$998.00',
      image: 'fa-headphones',
    },
  ];

  return (
    <>
      <Navbar />

      <div className="container py-4">

        {/* Breadcrumb */}
        <nav className="mb-4">
          <small className="text-muted">
            Home {'>'} Clothings {'>'} Men's Wear {'>'} Summer Clothing
          </small>
        </nav>

        <div className="row">

          {/* Sidebar */}
          <div className="col-lg-3 mb-4">

            <div className="card border-0 shadow-sm">
              <div className="card-body">

                <h5 className="fw-bold mb-3">
                  Categories
                </h5>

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

                <h5 className="fw-bold mb-3">
                  Brands
                </h5>

                {[
                  'Samsung',
                  'Apple',
                  'Huawei',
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

                <hr />

                <h5 className="fw-bold mb-3">
                  Condition
                </h5>

                <div className="form-check">
                  <input
                    type="radio"
                    name="condition"
                    className="form-check-input"
                    defaultChecked
                  />
                  <label className="form-check-label">
                    Any
                  </label>
                </div>

                <div className="form-check">
                  <input
                    type="radio"
                    name="condition"
                    className="form-check-input"
                  />
                  <label className="form-check-label">
                    Brand New
                  </label>
                </div>

                <div className="form-check">
                  <input
                    type="radio"
                    name="condition"
                    className="form-check-input"
                  />
                  <label className="form-check-label">
                    Used
                  </label>
                </div>

              </div>
            </div>

          </div>

          {/* Products */}
          <div className="col-lg-9">

            <div className="card border-0 shadow-sm mb-3">
              <div className="card-body d-flex justify-content-between align-items-center flex-wrap">

                <h6 className="mb-2 mb-md-0">
                  12,911 Items in Mobile Accessory
                </h6>

                <div>
                  <button className="btn btn-outline-secondary btn-sm me-2">
                    <i className="fas fa-th"></i>
                  </button>

                  <button className="btn btn-outline-secondary btn-sm">
                    <i className="fas fa-list"></i>
                  </button>
                </div>

              </div>
            </div>

            {products.map((product) => (
              <div
                key={product.id}
                className="card border-0 shadow-sm mb-3"
              >
                <div className="card-body">

                  <div className="row align-items-center">

                    <div className="col-md-3 text-center mb-3 mb-md-0">

                      <i
                        className={`fas ${product.image} fa-5x text-primary`}
                      ></i>

                    </div>

                    <div className="col-md-8">

                      <h5 className="fw-bold">
                        {product.name}
                      </h5>

                      <h4 className="text-dark fw-bold">
                        {product.price}
                      </h4>

                      <div className="mb-2">

                        <span className="text-warning">
                          ★★★★★
                        </span>

                        <span className="ms-2 text-muted">
                          7.5 | 154 orders
                        </span>

                        <span className="ms-2 text-success fw-bold">
                          Free Shipping
                        </span>

                      </div>

                      <p className="text-muted">
                        High quality electronic product
                        with premium features and fast
                        delivery.
                      </p>

                      <Link
                        href={`/products/${product.id}`}
                        className="text-decoration-none"
                      >
                        View Details
                      </Link>

                    </div>

                    <div className="col-md-1 text-end">

                      <button className="btn btn-light border">
                        <i className="far fa-heart"></i>
                      </button>

                    </div>

                  </div>

                </div>
              </div>
            ))}

            {/* Pagination */}

            <div className="d-flex justify-content-center mt-4">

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
            Subscribe to our Newsletter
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