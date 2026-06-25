'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function WishlistPage() {

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetch('http://localhost:5000/api/wishlist')
      .then((res) => res.json())
      .then((data) => {
        setWishlist(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error:', err);
        setLoading(false);
      });

  }, []);

  const removeFromWishlist = async (id) => {

    try {

      const response = await fetch(
        `http://localhost:5000/api/wishlist/${id}`,
        {
          method: 'DELETE',
        }
      );

      if (response.ok) {

        setWishlist(
          wishlist.filter(
            (item) => item._id !== id
          )
        );

        alert('Item removed from wishlist');

      } else {

        alert('Failed to remove item');
      }

    } catch (error) {

      alert('Server Error');
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <h3>Loading Wishlist...</h3>
      </div>
    );
  }

  return (

    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          <i className="fas fa-heart text-danger me-2"></i>
          My Wishlist
        </h2>

        <span className="badge bg-primary fs-6">
          {wishlist.length} Items
        </span>

      </div>

      {wishlist.length === 0 ? (

        <div className="card shadow-sm">

          <div className="card-body text-center p-5">

            <i className="fas fa-heart-broken fa-4x text-secondary mb-3"></i>

            <h4>Your Wishlist is Empty</h4>

            <p className="text-muted">
              Save products you love and buy them later.
            </p>

            <Link
              href="/products"
              className="btn btn-primary"
            >
              Browse Products
            </Link>

          </div>

        </div>

      ) : (

        <div className="row">

          {wishlist.map((product) => (

            <div
              className="col-md-3 mb-4"
              key={product._id}
            >

              <div className="card h-100 shadow-sm">

                <img
                  src={
                    product.image ||
                    'https://via.placeholder.com/300'
                  }
                  className="card-img-top"
                  alt={product.name}
                  height="250"
                />

                <div className="card-body">

                  <h6 className="fw-bold">
                    {product.name}
                  </h6>

                  <h5 className="text-primary">
                    ${product.price}
                  </h5>

                  <div className="text-warning mb-2">
                    ★★★★★
                  </div>

                  <p className="small text-muted">
                    {product.description}
                  </p>

                </div>

                <div className="card-footer bg-white border-0">

                  <Link
                    href={`/products/${product._id}`}
                    className="btn btn-outline-primary btn-sm w-100 mb-2"
                  >
                    View Details
                  </Link>

                  <button
                    className="btn btn-danger btn-sm w-100"
                    onClick={() =>
                      removeFromWishlist(product._id)
                    }
                  >
                    <i className="fas fa-trash me-2"></i>
                    Remove
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}