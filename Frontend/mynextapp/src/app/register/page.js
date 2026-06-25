'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/register',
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
        localStorage.setItem(
          'token',
          data.token
        );

        localStorage.setItem(
          'user',
          JSON.stringify(data.user)
        );

        alert('Registration Successful');

        router.push('/home');
      } else {
        alert(
          data.error || 'Registration Failed'
        );
      }
    } catch (error) {
      console.error(error);

      alert('Server Connection Failed');
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-4"
      style={{
        background:
          'linear-gradient(135deg, #0d6efd, #6f42c1)',
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5">
            <div
              className="card border-0 shadow-lg"
              style={{
                borderRadius: '20px',
              }}
            >
              <div className="card-body p-3 p-md-5">
                {/* Header */}
                <div className="text-center mb-4">
                  <div
                    className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '70px',
                      height: '70px',
                    }}
                  >
                    <i className="fas fa-user-plus fa-lg"></i>
                  </div>

                  <h2 className="fw-bold fs-3">
                    Create Account
                  </h2>

                  <p className="text-muted small">
                    Join us and start shopping today
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-user"></i>
                      </span>

                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter your full name"
                        required
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            name: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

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
                        placeholder="Enter your email"
                        required
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            email: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Password
                    </label>

                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-lock"></i>
                      </span>

                      <input
                        type="password"
                        className="form-control"
                        placeholder="Enter your password"
                        required
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            password: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 fw-bold py-2"
                    style={{
                      borderRadius: '10px',
                    }}
                  >
                    <i className="fas fa-user-check me-2"></i>
                    Register
                  </button>
                </form>

                <hr className="my-4" />

                <p className="text-center mb-0 small">
                  Already have an account?
                  <a
                    href="/login"
                    className="text-primary fw-bold text-decoration-none ms-1"
                  >
                    Login Here
                  </a>
                </p>
              </div>
            </div>

            <p className="text-center text-white mt-3 small">
              © 2026 Your Store. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}