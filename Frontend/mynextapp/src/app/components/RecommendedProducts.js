
'use client';

import Link from 'next/link';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function RecommendedProducts() {
  const products = [
    {
      id: 1,
      name: 'Smart Watch',
      price: '$89.00',
      description: 'Modern smartwatch with fitness tracking.',
      icon: 'fa-clock',
    },
    {
      id: 2,
      name: 'Laptop Pro',
      price: '$799.00',
      description: 'Powerful laptop for work and gaming.',
      icon: 'fa-laptop',
    },
    {
      id: 3,
      name: 'Wireless Headphones',
      price: '$59.00',
      description: 'Noise-cancelling premium headphones.',
      icon: 'fa-headphones',
    },
    {
      id: 4,
      name: 'Smart Phone',
      price: '$499.00',
      description: 'Latest generation smartphone.',
      icon: 'fa-mobile-alt',
    },
    {
      id: 5,
      name: 'Digital Camera',
      price: '$299.00',
      description: 'Capture your memories in HD.',
      icon: 'fa-camera',
    },
    {
      id: 6,
      name: 'Gaming Console',
      price: '$399.00',
      description: 'Next-level gaming experience.',
      icon: 'fa-gamepad',
    },
    {
      id: 7,
      name: 'Bluetooth Speaker',
      price: '$49.00',
      description: 'Portable speaker with rich sound.',
      icon: 'fa-volume-up',
    },
    {
      id: 8,
      name: 'Tablet Device',
      price: '$249.00',
      description: 'Portable and lightweight tablet.',
      icon: 'fa-tablet-alt',
    },
  ];

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">
          Recommended Items
        </h3>

        <Link
          href="/products"
          className="text-decoration-none"
        >
          View All
        </Link>
      </div>

      <div className="row g-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3"
          >
            <Link
              href={`/products/${product.id}`}
              className="text-decoration-none text-dark"
            >
              <div
                className="card h-100 border-0 shadow-sm"
                style={{
                  transition: '0.3s',
                  cursor: 'pointer',
                }}
              >
                <div
                  className="card-body text-center p-4"
                >
                  <div className="mb-3">
                    <i
                      className={`fas ${product.icon} fa-4x text-primary`}
                    ></i>
                  </div>

                  <h5 className="fw-bold">
                    {product.name}
                  </h5>

                  <h6 className="text-primary fw-bold">
                    {product.price}
                  </h6>

                  <p
                    className="text-muted small mb-0"
                  >
                    {product.description}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

