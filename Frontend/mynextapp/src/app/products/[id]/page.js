'use client';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function ProductDetailsPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error('Error fetching product:', err));
  }, [id]);

  if (!product) {
    return (
      <div className="text-center mt-5">
        <h4>Loading Product...</h4>
      </div>
    );
  }

  const relatedProducts = [
    {
      id: 1,
      name: 'Smart Watch',
      icon: 'fa-clock',
      price: '$45.00',
    },
    {
      id: 2,
      name: 'Headphones',
      icon: 'fa-headphones',
      price: '$65.00',
    },
    {
      id: 3,
      name: 'Laptop',
      icon: 'fa-laptop',
      price: '$499.00',
    },
    {
      id: 4,
      name: 'Camera',
      icon: 'fa-camera',
      price: '$299.00',
    },
    {
      id: 5,
      name: 'Phone',
      icon: 'fa-mobile-alt',
      price: '$199.00',
    },
    {
      id: 6,
      name: 'Tablet',
      icon: 'fa-tablet-alt',
      price: '$249.00',
    },
  ];
  const addToCart = () => {
  const cart =
    JSON.parse(
      localStorage.getItem('cart')
    ) || [];

  const exists = cart.find(
    (item) =>
      (item._id || item.id) ===
      (product._id || product.id)
  );

  if (exists) {
    alert('Product Already In Cart');
    return;
  }

  cart.push(product);

  localStorage.setItem(
    'cart',
    JSON.stringify(cart)
  );

  alert('Product Added To Cart');
};

const removeFromCart = () => {
  const cart =
    JSON.parse(
      localStorage.getItem('cart')
    ) || [];

  const updatedCart = cart.filter(
    (item) =>
      (item._id || item.id) !==
      (product._id || product.id)
  );

  localStorage.setItem(
    'cart',
    JSON.stringify(updatedCart)
  );

  alert('Product Removed From Cart');
};
  return (
    <>
      <Navbar />

      <div className="container py-4">

        {/* Breadcrumb */}

        <nav className="mb-4">
          <small className="text-muted">
            Home {'>'} Products {'>'} {product.name}
          </small>
        </nav>

        {/* Product Section */}

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">

            <div className="row">

              {/* Product Image */}

              <div className="col-lg-4 text-center mb-4">

                <div
                  className="border rounded p-5 bg-light"
                  style={{ minHeight: '350px' }}
                >
                  <i
                    className={`fas ${product.image} text-primary`}
                    style={{ fontSize: '150px' }}
                  ></i>
                </div>

                <div className="d-flex justify-content-center gap-2 mt-3">

                  {[1, 2, 3, 4, 5].map((item) => (
                    <div
                      key={item}
                      className="border rounded p-3 bg-light"
                    >
                      <i
                        className={`fas ${product.image}`}
                      ></i>
                    </div>
                  ))}

                </div>

              </div>

              {/* Product Details */}

              <div className="col-lg-5 mb-4">

                <span className="badge bg-success mb-3">
                  <i className="fas fa-check me-2"></i>
                  In Stock
                </span>

                <h3 className="fw-bold">
                  {product.name}
                </h3>

                <div className="mb-3">

                  <span className="text-warning">
                    ★★★★★
                  </span>

                  <span className="ms-2 text-warning">
                    {product.rating}
                  </span>

                  <span className="ms-3 text-muted">
                    {product.reviews} Reviews
                  </span>

                  <span className="ms-3 text-muted">
                    {product.sold} Sold
                  </span>

                </div>

                {/* Pricing */}

                <div className="bg-light p-3 rounded mb-4">

                  <div className="row text-center">

                    <div className="col-4">
                      <h4 className="text-danger fw-bold">
                        {product.price}
                      </h4>
                      <small>50-100 pcs</small>
                    </div>

                    <div className="col-4">
                      <h4 className="fw-bold">
                        $90.00
                      </h4>
                      <small>100-700 pcs</small>
                    </div>

                    <div className="col-4">
                      <h4 className="fw-bold">
                        $78.00
                      </h4>
                      <small>700+ pcs</small>
                    </div>

                  </div>

                </div>

                {/* Specifications */}

                <table className="table">

                  <tbody>
                    <tr>
                      <td className="fw-semibold">Price</td>
                      <td>{product.price}</td>
                    </tr>

                    <tr>
                      <td className="fw-semibold">Type</td>
                      <td>Classic Product</td>
                    </tr>

                    <tr>
                      <td className="fw-semibold">Material</td>
                      <td>Premium Material</td>
                    </tr>

                    <tr>
                      <td className="fw-semibold">Warranty</td>
                      <td>2 Years Warranty</td>
                    </tr>

                    <tr>
                      <td className="fw-semibold">Shipping</td>
                      <td>Worldwide Shipping</td>
                    </tr>
                  </tbody>

                </table>

              </div>

              {/* Seller Card */}

              <div className="col-lg-3">

                <div className="card border">

                  <div className="card-body">

                    <div className="d-flex align-items-center mb-3">

                      <div
                        className="bg-info text-white rounded d-flex align-items-center justify-content-center me-3"
                        style={{
                          width: '50px',
                          height: '50px',
                        }}
                      >
                        R
                      </div>

                      <div>
                        <small className="text-muted">
                          Supplier
                        </small>

                        <div className="fw-bold">
                          Guanjoi Trading LLC
                        </div>
                      </div>

                    </div>

                    <hr />

                    <p>
                      <i className="fas fa-map-marker-alt me-2"></i>
                      Germany, Berlin
                    </p>

                    <p>
                      <i className="fas fa-shield-alt me-2"></i>
                      Verified Seller
                    </p>

                    <p>
                      <i className="fas fa-globe me-2"></i>
                      Worldwide Shipping
                    </p>

                    <button
  className="btn btn-primary w-100 mb-2"
  onClick={addToCart}
>
  <i className="fas fa-cart-plus me-2"></i>
  Add To Cart
</button>

<button
  className="btn btn-outline-danger w-100"
  onClick={removeFromCart}
>
  <i className="fas fa-trash me-2"></i>
  Remove From Cart
</button>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </div>

        {/* Description */}

        <div className="row">

          <div className="col-lg-9">

            <div className="card border-0 shadow-sm mb-4">

              <div className="card-body">

                <ul className="nav nav-tabs mb-4">
                  <li className="nav-item">
                    <button className="nav-link active">
                      Description
                    </button>
                  </li>

                  <li className="nav-item">
                    <button className="nav-link">
                      Reviews
                    </button>
                  </li>

                  <li className="nav-item">
                    <button className="nav-link">
                      Shipping
                    </button>
                  </li>
                </ul>

                <p>{product.description}</p>

                <table className="table table-bordered mt-4">
                  <tbody>
                    <tr>
                      <td>Model</td>
                      <td>#8786867</td>
                    </tr>

                    <tr>
                      <td>Style</td>
                      <td>Classic Style</td>
                    </tr>

                    <tr>
                      <td>Certificate</td>
                      <td>ISO-898921212</td>
                    </tr>

                    <tr>
                      <td>Memory</td>
                      <td>36GB RAM</td>
                    </tr>
                  </tbody>
                </table>

              </div>

            </div>
          </div>

          {/* You May Like */}

          <div className="col-lg-3">

            <div className="card border-0 shadow-sm">

              <div className="card-body">

                <h5 className="fw-bold mb-3">
                  You May Like
                </h5>

                {relatedProducts.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="d-flex align-items-center mb-3"
                  >
                    <div className="me-3">
                      <i
                        className={`fas ${item.icon} fa-2x text-primary`}
                      ></i>
                    </div>

                    <div>
                      <div>{item.name}</div>

                      <small className="text-muted">
                        {item.price}
                      </small>
                    </div>
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

        {/* Related Products */}

        <div className="card border-0 shadow-sm mb-4">

          <div className="card-body">

            <h4 className="fw-bold mb-4">
              Related Products
            </h4>

            <div className="row g-3">

              {relatedProducts.map((item) => (
                <div
                  key={item.id}
                  className="col-6 col-md-4 col-lg-2"
                >
                  <Link
                    href={`/products/${item.id}`}
                    className="text-decoration-none text-dark"
                  >
                    <div className="card h-100">

                      <div className="card-body text-center">

                        <i
                          className={`fas ${item.icon} fa-3x text-primary mb-3`}
                        ></i>

                        <h6>{item.name}</h6>

                        <small className="text-muted">
                          {item.price}
                        </small>

                      </div>

                    </div>
                  </Link>
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Discount Banner */}

        <div
          className="p-4 rounded text-white mb-4"
          style={{
            background:
              'linear-gradient(90deg,#0d6efd,#4f46e5)',
          }}
        >
          <div className="d-flex justify-content-between align-items-center flex-wrap">

            <div>
              <h3 className="fw-bold">
                Super Discount on More Than 100 USD
              </h3>

              <p className="mb-0">
                Limited time offer available now.
              </p>
            </div>

            <button className="btn btn-warning text-white fw-bold">
              Shop Now
            </button>

          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}