'use client';

import './globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

import { useEffect } from 'react';
import Link from 'next/link';

export default function RootLayout({ children }) {

  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  return (
    <html lang="en">

      <body>

        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">

          <div className="container">

            <Link
              href="/"
              className="navbar-brand fw-bold"
            >
              <i className="fas fa-shopping-bag text-primary me-2"></i>
              Brand
            </Link>

            <div className="ms-auto d-flex gap-4">

              <Link href="/login">
                <i className="fas fa-user"></i>
              </Link>

              <Link href="/products">
                <i className="fas fa-box"></i>
              </Link>

              <Link href="/wishlist">
                <i className="fas fa-heart"></i>
              </Link>

              <Link href="/cart">
                <i className="fas fa-cart-shopping"></i>
              </Link>

            </div>

          </div>

        </nav>

        {children}

        <footer className="bg-light py-4 mt-5">

          <div className="container text-center">

            <h5>Brand</h5>

            <p>
              Best information about the company
            </p>

            <p>
              © 2026 Ecommerce App
            </p>

          </div>

        </footer>

      </body>

    </html>
  );
}