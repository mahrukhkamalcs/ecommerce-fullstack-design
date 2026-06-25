'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const cartItems =
      JSON.parse(
        localStorage.getItem('cart')
      ) || [];

    setCart(cartItems);
  }, []);

  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) =>
        item._id !== id &&
        item.id !== id
    );

    setCart(updatedCart);

    localStorage.setItem(
      'cart',
      JSON.stringify(updatedCart)
    );
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total + Number(item.price),
    0
  );

  return (
    <div className="container py-5">

      {/* Header */}

      <div className="text-center mb-5">
        <h1 className="fw-bold">
          <i className="fas fa-cart-shopping me-3 text-primary"></i>
          Shopping Cart
        </h1>

        <p className="text-muted">
          Review your selected products
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-5">

          <i
            className="fas fa-cart-arrow-down text-secondary mb-3"
            style={{
              fontSize: '80px',
            }}
          ></i>

          <h3>Your Cart Is Empty</h3>

          <p className="text-muted">
            Add products to continue shopping
          </p>

          <Link
            href="/products"
            className="btn btn-primary mt-3"
          >
            Browse Products
          </Link>

        </div>
      ) : (
        <div className="row">

          {/* Cart Items */}

          <div className="col-lg-8">

            {cart.map((item, index) => (

              <div
                key={index}
                className="card shadow-sm border-0 mb-4"
              >
                <div className="card-body">

                  <div className="row align-items-center">

                    {/* Image */}

                    <div className="col-md-3 text-center">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded"
                        style={{
                          maxHeight: '120px',
                          objectFit: 'contain',
                        }}
                      />

                    </div>

                    {/* Product Details */}

                    <div className="col-md-6 mt-3 mt-md-0">

                      <h5 className="fw-bold">
                        {item.name}
                      </h5>

                      <p className="text-muted mb-2">
                        {item.category}
                      </p>

                      <h6 className="text-primary fw-bold">
                        ${item.price}
                      </h6>

                    </div>

                    {/* Remove */}

                    <div className="col-md-3 text-md-end mt-3 mt-md-0">

                      <button
                        className="btn btn-danger"
                        onClick={() =>
                          removeItem(
                            item._id || item.id
                          )
                        }
                      >
                        <i className="fas fa-trash me-2"></i>
                        Remove
                      </button>

                    </div>

                  </div>

                </div>
              </div>

            ))}

          </div>

          {/* Summary */}

          <div className="col-lg-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h4 className="fw-bold mb-4">
                  Order Summary
                </h4>

                <div className="d-flex justify-content-between mb-3">

                  <span>
                    Items
                  </span>

                  <span>
                    {cart.length}
                  </span>

                </div>

                <div className="d-flex justify-content-between mb-3">

                  <span>
                    Total
                  </span>

                  <span className="fw-bold text-primary">
                    ${totalPrice.toFixed(2)}
                  </span>

                </div>

                <hr />

                <button className="btn btn-success w-100 mb-2">

                  <i className="fas fa-credit-card me-2"></i>

                  Checkout

                </button>

                <Link
                  href="/products"
                  className="btn btn-outline-primary w-100"
                >
                  Continue Shopping
                </Link>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}