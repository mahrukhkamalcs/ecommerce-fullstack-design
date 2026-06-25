'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email === 'admin@123.com' &&
      password === 'admin123'
    ) {
      localStorage.setItem('isAdmin', 'true');
      router.push('/admin');
    } else {
      setError('Invalid admin credentials');
    }
  };

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center">

      <div
        className="card shadow border-0"
        style={{ maxWidth: '450px', width: '100%' }}
      >
        <div className="card-body p-5">

          <div className="text-center mb-4">
            <i className="fas fa-user-shield text-primary fa-4x mb-3"></i>

            <h2 className="fw-bold">
              Admin Login
            </h2>

            <p className="text-muted">
              Access the Admin Dashboard
            </p>
          </div>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>

            <div className="mb-3">
              <label className="form-label">
                Admin Email
              </label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              <i className="fas fa-right-to-bracket me-2"></i>
              Login as Admin
            </button>

          </form>

          <div className="text-center mt-4">

            <Link
              href="/"
              className="text-decoration-none"
            >
              <i className="fas fa-arrow-left me-2"></i>
              Back to Home
            </Link>

          </div>

        </div>
      </div>

    </div>
  );
}