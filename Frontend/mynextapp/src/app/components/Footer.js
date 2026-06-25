
'use client';
import Link from 'next/link';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Footer() {
  return (
    <footer className="bg-white border-top mt-5">

      <div className="container py-5">

        <div className="row">

          {/* Brand */}
          <div className="col-lg-3 mb-4">

            <h4 className="text-primary fw-bold">
              <i className="fas fa-shopping-bag me-2"></i>
              Brand
            </h4>

            <p className="text-muted">
              Best information about the company
              goes here but now lorem ipsum is.
            </p>

            <div className="d-flex gap-3">

              <i className="fab fa-facebook text-secondary"></i>

              <i className="fab fa-twitter text-secondary"></i>

              <i className="fab fa-linkedin text-secondary"></i>

              <i className="fab fa-instagram text-secondary"></i>

              <i className="fab fa-youtube text-secondary"></i>

            </div>

          </div>

          {/* About */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">About</h6>

            <ul className="list-unstyled">
              <li><Link href="#" className="text-muted text-decoration-none">About Us</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Find Store</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Categories</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Blogs</Link></li>
            </ul>
          </div>

          {/* Partnership */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Partnership</h6>

            <ul className="list-unstyled">
              <li><Link href="#" className="text-muted text-decoration-none">About Us</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Find Store</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Categories</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Blogs</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Information</h6>

            <ul className="list-unstyled">
              <li><Link href="#" className="text-muted text-decoration-none">Help Center</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Money Refund</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Shipping</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Contact Us</Link></li>
            </ul>
          </div>

          {/* User */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">For Users</h6>

            <ul className="list-unstyled">
              <li><Link href="/login" className="text-muted text-decoration-none">Login</Link></li>
              <li><Link href="/register" className="text-muted text-decoration-none">Register</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">Settings</Link></li>
              <li><Link href="#" className="text-muted text-decoration-none">My Orders</Link></li>
            </ul>

            <div className="mt-3">
              <button className="btn btn-dark btn-sm me-2">
                <i className="fab fa-apple me-1"></i>
                App Store
              </button>

              <button className="btn btn-dark btn-sm">
                <i className="fab fa-google-play me-1"></i>
                Play Store
              </button>
            </div>
          </div>

        </div>
      </div>

      <div className="bg-light border-top py-3">
        <div className="container d-flex justify-content-between align-items-center">

          <small className="text-muted">
            © 2026 Ecommerce.
          </small>

          <small className="text-muted">
            English
          </small>

        </div>
      </div>

    </footer>
  );
}
