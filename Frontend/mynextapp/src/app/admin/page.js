'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function AdminPage() {
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    image: '',
    price: '',
    featured: false,
  });

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');

    if (isAdmin !== 'true') {
      router.push('/adminLogin');
      return;
    }

    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        'http://localhost:5000/api/products'
      );

      const data = await res.json();

      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } =
      e.target;

    setFormData({
      ...formData,
      [name]:
        type === 'checkbox'
          ? checked
          : value,
    });
  };

  const addProduct = async () => {
    try {
      await fetch(
        'http://localhost:5000/api/products',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify(formData),
        }
      );

      resetForm();
      fetchProducts();

    } catch (error) {
      console.log(error);
    }
  };

  const updateProduct = async () => {
    try {
      await fetch(
        `http://localhost:5000/api/products/${editingId}`,
        {
          method: 'PUT',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify(formData),
        }
      );

      resetForm();
      fetchProducts();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (id) => {

    if (
      !confirm(
        'Are you sure you want to delete this product?'
      )
    )
      return;

    try {
      await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: 'DELETE',
        }
      );

      fetchProducts();

    } catch (error) {
      console.log(error);
    }
  };

  const editProduct = (product) => {

    setEditingId(product._id);

    setFormData({
      name: product.name || '',
      description:
        product.description || '',
      category:
        product.category || '',
      image: product.image || '',
      price: product.price || '',
      featured:
        product.featured || false,
    });
  };

  const resetForm = () => {

    setEditingId(null);

    setFormData({
      name: '',
      description: '',
      category: '',
      image: '',
      price: '',
      featured: false,
    });
  };

  const logout = () => {
    localStorage.removeItem('isAdmin');
    router.push('/adminLogin');
  };

  return (
    <div className="bg-light min-vh-100">

      {/* Navbar */}

      <nav className="navbar navbar-dark bg-primary shadow">

        <div className="container">

          <span className="navbar-brand fw-bold">
            <i className="fas fa-user-shield me-2"></i>
            Admin Dashboard
          </span>

          <div>

            <Link
              href="/home"
              className="btn btn-light me-2"
            >
              Home
            </Link>

            <Link
              href="/products"
              className="btn btn-warning me-2"
            >
              Products
            </Link>

            <button
              className="btn btn-danger"
              onClick={logout}
            >
              Logout
            </button>

          </div>

        </div>

      </nav>

      <div className="container py-4">

        {/* Stats */}

        <div className="row mb-4">

          <div className="col-md-4 mb-3">

            <div className="card border-0 shadow-sm">

              <div className="card-body">

                <h6 className="text-muted">
                  Total Products
                </h6>

                <h2 className="fw-bold">
                  {products.length}
                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4 mb-3">

            <div className="card border-0 shadow-sm">

              <div className="card-body">

                <h6 className="text-muted">
                  Featured Products
                </h6>

                <h2 className="fw-bold">
                  {
                    products.filter(
                      (p) => p.featured
                    ).length
                  }
                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4 mb-3">

            <div className="card border-0 shadow-sm">

              <div className="card-body">

                <h6 className="text-muted">
                  Categories
                </h6>

                <h2 className="fw-bold">
                  {
                    [
                      ...new Set(
                        products.map(
                          (p) => p.category
                        )
                      ),
                    ].length
                  }
                </h2>

              </div>

            </div>

          </div>

        </div>

        {/* Product Form */}

        <div className="card border-0 shadow mb-4">

          <div className="card-header bg-white">

            <h4 className="mb-0">
              <i className="fas fa-box-open me-2"></i>

              {editingId
                ? 'Edit Product'
                : 'Add Product'}
            </h4>

          </div>

          <div className="card-body">

            <div className="row g-3">

              <div className="col-md-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Product Name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  className="form-control"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  className="form-control"
                  value={formData.category}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <input
                  type="text"
                  name="image"
                  placeholder="Image URL"
                  className="form-control"
                  value={formData.image}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <textarea
                  rows="3"
                  name="description"
                  placeholder="Description"
                  className="form-control"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">

                <div className="form-check">

                  <input
                    type="checkbox"
                    name="featured"
                    className="form-check-input"
                    checked={formData.featured}
                    onChange={handleChange}
                  />

                  <label className="form-check-label">
                    Featured Product
                  </label>

                </div>

              </div>

            </div>

            <div className="mt-3">

              {editingId ? (

                <button
                  className="btn btn-success me-2"
                  onClick={updateProduct}
                >
                  <i className="fas fa-save me-2"></i>
                  Update Product
                </button>

              ) : (

                <button
                  className="btn btn-primary me-2"
                  onClick={addProduct}
                >
                  <i className="fas fa-plus me-2"></i>
                  Add Product
                </button>

              )}

              <button
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Reset
              </button>

            </div>

          </div>

        </div>

        {/* Products Table */}

        <div className="card border-0 shadow">

          <div className="card-header bg-white">

            <h4 className="mb-0">
              <i className="fas fa-list me-2"></i>
              Product Management
            </h4>

          </div>

          <div className="card-body">

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead>

                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>

                </thead>

                <tbody>

                  {products.map((product) => (

                    <tr key={product._id}>

                      <td>
                        <img
                          src={product.image}
                          alt={product.name}
                          width="60"
                          height="60"
                          className="rounded"
                        />
                      </td>

                      <td>{product.name}</td>

                      <td>{product.category}</td>

                      <td>
                        ${product.price}
                      </td>

                      <td>

                        {product.featured ? (
                          <span className="badge bg-success">
                            Yes
                          </span>
                        ) : (
                          <span className="badge bg-secondary">
                            No
                          </span>
                        )}

                      </td>

                      <td>

                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() =>
                            editProduct(product)
                          }
                        >
                          <i className="fas fa-edit"></i>
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteProduct(
                              product._id
                            )
                          }
                        >
                          <i className="fas fa-trash"></i>
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}