'use client';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        if (data.token) {
          localStorage.setItem(
            'token',
            data.token
          );
        }

        if (data.user) {
          localStorage.setItem(
            'user',
            JSON.stringify(data.user)
          );
        }

        alert('Login Successful');

        router.push('/home');
      } else {
        alert(
          data.error ||
          data.message ||
          'Invalid Email or Password'
        );
      }
    } catch (error) {
      console.error(error);

      alert('Server Connection Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(to right, #e3f2fd, #ffffff)',
      }}
    >
      <div className="row min-vh-100">
        {/* Left Side */}
        <div
          className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center text-center p-5"
        >
          <i
            className="fas fa-cart-shopping text-primary mb-4"
            style={{ fontSize: '90px' }}
          ></i>

          <h1 className="fw-bold">
            Welcome Back!
          </h1>

          <p
            className="text-muted mt-3"
            style={{
              maxWidth: '500px',
            }}
          >
            Sign in to continue shopping,
            manage your orders,
            wishlist, and profile.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
            alt="shopping"
            width="280"
            className="mt-4"
          />
        </div>

        {/* Right Side */}
        <div
          className="col-lg-6 d-flex justify-content-center align-items-center"
        >
          <div
            className="card border-0 shadow-lg"
            style={{
              width: '100%',
              maxWidth: '500px',
              borderRadius: '20px',
            }}
          >
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <i
                  className="fas fa-user-circle text-primary"
                  style={{
                    fontSize: '70px',
                  }}
                ></i>

                <h2 className="fw-bold mt-3">
                  Login
                </h2>

                <p className="text-muted">
                  Sign in to your account
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="fas fa-envelope"></i>
                    </span>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter Email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="fas fa-lock"></i>
                    </span>

                    <input
                      type={
                        showPassword
                          ? 'text'
                          : 'password'
                      }
                      className="form-control"
                      placeholder="Enter Password"
                      required
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          password:
                            e.target.value,
                        })
                      }
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                    >
                      <i
                        className={
                          showPassword
                            ? 'fas fa-eye-slash'
                            : 'fas fa-eye'
                        }
                      ></i>
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div
                  className="d-flex justify-content-between mb-4"
                >
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                    />

                    <label className="form-check-label">
                      Remember Me
                    </label>
                  </div>

                  <a
                    href="#"
                    className="text-decoration-none"
                  >
                    Forgot Password?
                  </a>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                      ></span>
                      Logging In...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-right-to-bracket me-2"></i>
                      Login
                    </>
                  )}
                </button>
              </form>

              {/* Register */}
              <div
                className="text-center mt-4"
              >
                <p className="mb-0">
                  Don't have an account?

                  <Link
                    href="/register"
                    className="text-primary fw-bold ms-2 text-decoration-none"
                  >
                    Register Now
                  </Link>
                </p>
              </div>

              {/* Back */}
              <div
                className="text-center mt-3"
              >
                <Link
                  href="/"
                  className="text-decoration-none"
                >
                  ← Back to Landing Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}